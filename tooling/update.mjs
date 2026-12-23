/**
 * Takes the latest build of the unity-core-modules ref the application pins (`#build/<branch>` or `#v<version>`).
 * Run from the application root: `node node_modules/unity-core-modules/tooling/update.mjs` (the `core:update` script).
 * `--lock-only` only drops the lock entry, for a script that installs afterwards anyway (the application's `yarn ci`,
 * which deletes `node_modules` together with this file before it installs).
 *
 * yarn 1 keeps the commit locked in `yarn.lock` for a git dependency: `yarn install` reinstalls it and `yarn upgrade`
 * re-resolves the whole dependency tree. Dropping only this package's lock entry makes `yarn install` resolve
 * the ref again and leaves every other dependency as locked.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const NAME = "unity-core-modules";

/** `yarn.lock` without the entry of `name`; the same text when there is none. */
export function dropLockEntry(lock, name = NAME) {
    const blocks = lock.split(/\n(?=\S)/);
    const header = new RegExp(`^"?${ name }@`);

    return blocks.filter((block) => !header.test(block)).join("\n");
}

function installedVersion(root) {
    const file = join(root, "node_modules", NAME, "package.json");

    return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).version : "none";
}

function main(root, { lockOnly }) {
    const lockFile = join(root, "yarn.lock");

    if (!existsSync(lockFile)) {
        throw new Error(`${ NAME } update: no yarn.lock in ${ root }, run it from the application root`);
    }

    const before = installedVersion(root);
    const lock = readFileSync(lockFile, "utf8");

    writeFileSync(lockFile, dropLockEntry(lock));

    if (lockOnly) {
        console.log(`${ NAME }: lock entry dropped, the next install resolves the pinned ref again (now ${ before })`);
        return;
    }

    const { status } = spawnSync("yarn", [ "install" ], { cwd: root, stdio: "inherit" });

    if (status !== 0) {
        writeFileSync(lockFile, lock);
        throw new Error(`${ NAME } update: yarn install failed, yarn.lock restored`);
    }

    const after = installedVersion(root);

    console.log(before === after ? `${ NAME } is up to date: ${ after }` : `${ NAME }: ${ before } -> ${ after }`);
}

// realpath: under `yarn link` the script is started through a symlink
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main(process.cwd(), { lockOnly: process.argv.includes("--lock-only") });
}
