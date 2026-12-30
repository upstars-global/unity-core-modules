import { readFileSync } from "node:fs";
const commitPartial = readFileSync("./changelog-template-commit.hbs", { encoding: "utf-8" });

function finalizeContext (context) {
    for (const commitGroup of context.commitGroups) {
        for (const commit of commitGroup.commits) {
            commit.bodyLines = commit.body?.split("\n").filter((line) => line !== "") ?? [];
        }
    }

    return context;
}

export default {
    branches: [ "main" ],
    // `v<version>` tags point at the built artifact (scripts/release-artifact.mjs), source releases are `src-v<version>`
    tagFormat: "src-v${version}",
    preset: "conventionalcommits",
    plugins: [
        [ "@semantic-release/commit-analyzer", {
            releaseRules: [
                { type: "feat", release: "minor" },

                { type: "fix", release: "patch" },
                { type: "perf", release: "patch" },
                { type: "refactor", release: "patch" },
                { type: "revert", release: "patch" },
                { type: "chore", release: "patch" },
                { type: "test", release: "patch" },

                { type: "style", release: false },
                { type: "docs", release: false },

                { breaking: true, release: "major" },
                { type: "BREAKING CHANGE", release: "major" },
            ],
        } ],

        [ "@semantic-release/release-notes-generator", {
            preset: "conventionalcommits",
            parserOpts: {
                noteKeywords: [ "BREAKING CHANGE", "BREAKING CHANGES" ],
            },
            writerOpts: {
                commitPartial,
                finalizeContext,
            },
            presetConfig: {
                types: [
                    { type: "revert", section: "⏪ Reverts", hidden: false },
                    { type: "fix", section: "🐛 Bug Fixes", hidden: false },
                    { type: "feat", section: "🚀 Features", hidden: false },
                    { type: "chore", section: "🔧 Maintenance", hidden: false },
                    { type: "docs", section: "📖 Documentation", hidden: false },
                    { type: "style", section: "💅 Code Style", hidden: false },
                    { type: "refactor", section: "🔨 Refactoring", hidden: false },
                    { type: "perf", section: "⚡ Performance", hidden: false },
                    { type: "test", section: "🧪 Testing", hidden: false },
                    { type: "breaking", section: "⚠ Breaking Changes", hidden: false },
                    { type: "other", section: "📌 Other Changes", hidden: false },
                ],
            },
        } ],
        [ "@semantic-release/changelog", {
            changelogTitle: "# Changelog\n\nReleases before 2.0.0: [CHANGELOG-v1.md](CHANGELOG-v1.md).",
        } ],
        [ "@semantic-release/exec", {
            prepareCmd: "node -e \"let pkg=require('./package.json'); pkg.version='${nextRelease.version}'; require('fs').writeFileSync('package.json', JSON.stringify(pkg, null, 2));\"",
            publishCmd: "node scripts/release-artifact.mjs --version ${nextRelease.version} --push",
            successCmd: "node send-slack-notification.js \"${nextRelease.version}\" \"${process.env.REPO_URL}\"",
        } ],
        [ "@semantic-release/git", {
            assets: [ "package.json", "CHANGELOG.md" ],
            message: "chore(release): ${nextRelease.version} [skip ci]",
        } ],
    ],
};
