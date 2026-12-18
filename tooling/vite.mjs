/*
 * Vite / Vitest plugin: rewrites `import { a, b } from "unity-core-modules"` into imports of the modules that
 * own `a` and `b` (`unity-core-modules/store/...`). Meant for unit tests: a root import there evaluates the
 * whole package once per test file, and modules loaded from setup files ignore later `vi.mock` calls.
 * Builds do not need it: the package is `sideEffects: false`, so root imports tree-shake.
 */
import fs from "node:fs";

const PACKAGE = "unity-core-modules";
const STATEMENT = /\b(import|export)\s*\{([^}]*)\}\s*from\s*(["'])unity-core-modules\3;?/g;

function loadMap() {
    return JSON.parse(fs.readFileSync(new URL("../dist/exports-map.json", import.meta.url), "utf8"));
}

/** @returns {{ local: string, imported: string, type: boolean }[]} */
function parseSpecifiers(list) {
    return list.split(",").map((item) => item.trim()).filter(Boolean).map((item) => {
        const type = /^type\s/.test(item);
        const [ imported, local = imported ] = item.replace(/^type\s+/, "").split(/\s+as\s+/).map((part) => part.trim());

        return { imported, local, type };
    });
}

export function rewriteRootImports(code, map) {
    if (!code.includes(PACKAGE)) {
        return null;
    }

    let changed = false;
    const result = code.replace(STATEMENT, (statement, keyword, list, quote) => {
        const bySource = new Map();
        const rest = [];

        for (const specifier of parseSpecifiers(list)) {
            if (specifier.type) {
                changed = true;
                continue;
            }

            const owner = map[specifier.imported];

            if (!owner) {
                rest.push(specifier);
                continue;
            }

            const [ subpath, name ] = owner;
            const source = `${ PACKAGE }/${ subpath }`;
            const text = name === specifier.local ? name : `${ name } as ${ specifier.local }`;

            bySource.set(source, [ ...(bySource.get(source) ?? []), text ]);
        }

        if (!bySource.size && rest.length) {
            return statement;
        }

        changed = true;
        const statements = [ ...bySource ].map(([ source, names ]) => `${ keyword } { ${ names.join(", ") } } from ${ quote }${ source }${ quote };`);

        if (rest.length) {
            const names = rest.map(({ imported, local }) => (imported === local ? imported : `${ imported } as ${ local }`));

            statements.push(`${ keyword } { ${ names.join(", ") } } from ${ quote }${ PACKAGE }${ quote };`);
        }

        // keep the line count, so source maps and coverage still point at the right lines
        return statements.join(" ") + "\n".repeat((statement.match(/\n/g) ?? []).length);
    });

    return changed ? result : null;
}

/** @returns {import("vite").Plugin} */
export function unityCoreImports() {
    let map;

    return {
        name: "unity-core-modules:imports",
        // after the Vue and TypeScript transforms: type-only imports are gone and SFC sub-requests stay untouched
        enforce: "post",
        transform(code, id) {
            if (id.includes("/node_modules/") || id.startsWith("\0")) {
                return null;
            }

            map ??= loadMap();
            const result = rewriteRootImports(code, map);

            return result === null ? null : { code: result, map: null };
        },
    };
}
