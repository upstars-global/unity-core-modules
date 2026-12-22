/*
 * Writes `dist/exports-map.json`: every name exported from the package root, mapped to the module that
 * owns it, as `[subpath, exportedName]`. The `unity-core-modules/vite` plugin uses it to turn root imports
 * into subpath imports where a whole-package import gets in the way (unit tests with module mocks).
 */
import fs from "node:fs";
import path from "node:path";

import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");
const config = ts.getParsedCommandLineOfConfigFile(path.join(ROOT, "tsconfig.json"), {}, {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: (diagnostic) => {
        throw new Error(ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n"));
    },
});
const program = ts.createProgram(config.fileNames, config.options);
const checker = program.getTypeChecker();

function target(symbol) {
    return symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
}

function exportsOf(file) {
    const source = program.getSourceFile(file);
    const symbol = source && checker.getSymbolAtLocation(source);

    return symbol ? checker.getExportsOfModule(symbol) : [];
}

const modules = program.getSourceFiles()
    .filter((source) => source.fileName.startsWith(`${ SRC }/`) && !source.fileName.endsWith(".d.ts"))
    // barrels only: `src/index.ts` and `src/<layer>/index.ts`; a nested `index.ts` is a module of its own
    .filter((source) => !/^([^/]+\/)?index\.ts$/.test(path.relative(SRC, source.fileName).split(path.sep).join("/")))
    .map((source) => ({
        file: source.fileName,
        id: path.relative(SRC, source.fileName).replace(/\.ts$/, "").split(path.sep).join("/"),
        exports: exportsOf(source.fileName).map((symbol) => ({ name: symbol.escapedName, target: target(symbol) })),
    }));

const map = {};

for (const symbol of exportsOf(path.join(SRC, "index.ts"))) {
    const name = String(symbol.escapedName);
    const wanted = target(symbol);
    const candidates = modules.flatMap((module) => module.exports
        .filter((item) => item.target === wanted)
        .map((item) => ({ module, name: String(item.name) })));
    const declares = (candidate) => (wanted.declarations ?? []).some((node) => node.getSourceFile().fileName === candidate.module.file);
    const best = candidates.find((candidate) => candidate.name === name && declares(candidate))
        ?? candidates.find((candidate) => candidate.name === name)
        ?? candidates[0];

    if (!best) {
        throw new Error(`exports-map: no module exports "${ name }"`);
    }

    map[name] = [ best.module.id, best.name ];
}

fs.writeFileSync(path.join(ROOT, "dist/exports-map.json"), `${ JSON.stringify(map, null, 1) }\n`);
console.log(`exports-map: ${ Object.keys(map).length } names`);
