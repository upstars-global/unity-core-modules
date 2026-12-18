/*
 * Builds the package artifact: the built files only, no sources, no build on install.
 *
 *   node scripts/release-artifact.mjs --version 1.133.0 [--push]   commit to `release`, tag `v1.133.0`
 *   node scripts/release-artifact.mjs --branch UN-3593 [--push]    commit to `build/UN-3593` (force)
 *   add --skip-build to reuse an existing `dist`
 *
 * The commit is written with git plumbing from a temporary index, so the working tree is not touched.
 * Without --push the commit is only created locally and its sha is printed.
 * Pushing uses GITHUB_TOKEN and GITHUB_REPOSITORY when they are set (CI), the `origin` remote otherwise.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** What the artifact holds besides package.json. `ai-kit` is read by the applications from node_modules. */
export const PACKAGE_FILES = [ "dist", "tooling", "types", "ai-kit", "README.md", "CHANGELOG.md" ];

/** Exports that point at sources: the artifact has none. */
const SOURCE_EXPORT = /^\.\/src(\/|$)/;

/** package.json of the artifact: no scripts, dev tooling or source exports, so installing it builds nothing. */
export function artifactPackageJson(pkg, version) {
    const { scripts: _scripts, devDependencies: _dev, "lint-staged": _lintStaged, ...rest } = pkg;
    const exports = Object.fromEntries(Object.entries(pkg.exports ?? {}).filter(([ key ]) => !SOURCE_EXPORT.test(key)));

    return { ...rest, version, exports, files: PACKAGE_FILES };
}

/** `build/<branch>` ref for a task branch; refs cannot hold some characters a branch name may not have either. */
export function buildBranchRef(branch) {
    if (!branch || /[\s~^:?*[\\]|\.\.|@\{/.test(branch)) {
        throw new Error(`release-artifact: invalid branch name "${ branch }"`);
    }

    return `build/${ branch }`;
}

function parseArgs(argv) {
    const args = { push: argv.includes("--push"), skipBuild: argv.includes("--skip-build") };

    for (const name of [ "version", "branch" ]) {
        const index = argv.indexOf(`--${ name }`);

        if (index !== -1) {
            args[name] = argv[index + 1];
        }
    }

    if (Boolean(args.version) === Boolean(args.branch)) {
        throw new Error("release-artifact: pass exactly one of --version <x.y.z> or --branch <name>");
    }

    if (args.version && !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(args.version)) {
        throw new Error(`release-artifact: invalid version "${ args.version }"`);
    }

    return args;
}

function git(args, options = {}) {
    return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: [ "pipe", "pipe", "inherit" ], ...options }).trim();
}

function remote() {
    const { GITHUB_TOKEN, GITHUB_REPOSITORY } = process.env;

    return GITHUB_TOKEN && GITHUB_REPOSITORY
        ? `https://x-access-token:${ GITHUB_TOKEN }@github.com/${ GITHUB_REPOSITORY }.git`
        : "origin";
}

/** Head of a remote branch, or null when it does not exist yet. */
function remoteHead(url, branch) {
    const line = git([ "ls-remote", "--heads", url, `refs/heads/${ branch }` ]);

    if (!line) {
        return null;
    }

    const sha = line.split(/\s+/)[0];

    git([ "fetch", "--quiet", "--no-tags", url, sha ]);

    return sha;
}

function stage(pkg, version) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "unity-core-artifact-"));

    for (const file of PACKAGE_FILES) {
        if (!fs.existsSync(path.join(ROOT, file))) {
            throw new Error(`release-artifact: ${ file } is missing, run the build first`);
        }

        fs.cpSync(path.join(ROOT, file), path.join(dir, file), { recursive: true });
    }

    fs.writeFileSync(path.join(dir, "package.json"), `${ JSON.stringify(artifactPackageJson(pkg, version), null, 2) }\n`);

    return dir;
}

function commit(dir, message, parent) {
    const env = {
        ...process.env,
        GIT_DIR: path.resolve(ROOT, git([ "rev-parse", "--git-common-dir" ])),
        GIT_INDEX_FILE: path.join(dir, "..", `${ path.basename(dir) }.index`),
        GIT_WORK_TREE: dir,
        GIT_AUTHOR_NAME: process.env.GIT_AUTHOR_NAME ?? "unity-core-release",
        GIT_AUTHOR_EMAIL: process.env.GIT_AUTHOR_EMAIL ?? "unity-core-release@users.noreply.github.com",
        GIT_COMMITTER_NAME: process.env.GIT_COMMITTER_NAME ?? "unity-core-release",
        GIT_COMMITTER_EMAIL: process.env.GIT_COMMITTER_EMAIL ?? "unity-core-release@users.noreply.github.com",
    };

    git([ "add", "--all", "--force", "." ], { env, cwd: dir });
    const tree = git([ "write-tree" ], { env, cwd: dir });

    return git([ "commit-tree", tree, ...(parent ? [ "-p", parent ] : []), "-m", message ], { env, cwd: dir });
}

function main() {
    const args = parseArgs(process.argv.slice(2));
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
    const source = git([ "rev-parse", "HEAD" ]);
    const url = remote();

    if (!args.skipBuild) {
        execFileSync("yarn", [ "build" ], { cwd: ROOT, stdio: "inherit" });
    }

    if (args.version) {
        const dir = stage(pkg, args.version);
        const sha = commit(dir, `release: ${ args.version }\n\nBuilt from ${ source }.`, remoteHead(url, "release"));

        git([ "tag", `v${ args.version }`, sha ]);
        console.log(`release-artifact: v${ args.version } -> ${ sha }`);

        if (args.push) {
            git([ "push", "--quiet", url, `${ sha }:refs/heads/release`, `refs/tags/v${ args.version }` ]);
        }

        return;
    }

    const ref = buildBranchRef(args.branch);
    const version = `${ pkg.version }-build.${ source.slice(0, 7) }`;
    // no parent: a build branch holds only the latest build and is force-pushed
    const sha = commit(stage(pkg, version), `build: ${ args.branch } ${ version }\n\nBuilt from ${ source }.`, null);

    console.log(`release-artifact: ${ ref } -> ${ sha }`);

    if (args.push) {
        git([ "push", "--quiet", "--force", url, `${ sha }:refs/heads/${ ref }` ]);
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        main();
    } catch (error) {
        console.error(error instanceof Error ? error.message : error);
        process.exit(1);
    }
}
