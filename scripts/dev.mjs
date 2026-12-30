/*
 * `yarn dev`: keeps `dist` current for an application that uses the package through `yarn link`.
 * One full build, then `vite build --watch` for JS, `tsc --watch` for declarations, and barrels plus
 * `dist/exports-map.json` regenerated after changes in `src`.
 */
import { execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BIN = path.join(ROOT, "node_modules/.bin");
const children = [];

function run(command, args) {
    const child = spawn(path.join(BIN, command), args, { cwd: ROOT, stdio: "inherit" });

    children.push(child);
    child.on("exit", (code) => {
        if (code) {
            console.error(`dev: ${ command } exited with ${ code }`);
            stop(code);
        }
    });
}

function stop(code = 0) {
    for (const child of children) {
        child.kill();
    }

    process.exit(code);
}

execFileSync("yarn", [ "build" ], { cwd: ROOT, stdio: "inherit" });

run("vite", [ "build", "--watch", "--emptyOutDir", "false" ]);
run("tsc", [ "-p", "tsconfig.build.json", "--watch", "--preserveWatchOutput" ]);

let timer;

fs.watch(path.join(ROOT, "src"), { recursive: true }, (_event, file) => {
    // barrels are written by the step below: their own changes must not restart it
    if (!file || /(^|\/)index\.ts$/.test(file)) {
        return;
    }

    clearTimeout(timer);
    timer = setTimeout(() => {
        try {
            execFileSync("node", [ "scripts/barrels.mjs" ], { cwd: ROOT, stdio: "inherit" });
            execFileSync("node", [ "scripts/exports-map.mjs" ], { cwd: ROOT, stdio: "inherit" });
        } catch {
            // the error is already printed; the next change retries
        }
    }, 1000);
});

process.on("SIGINT", () => stop());
process.on("SIGTERM", () => stop());
