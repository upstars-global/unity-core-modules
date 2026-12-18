import { isServer } from "./ssrHelpers.js";
async function normalizeCmsHtml(html) {
  if (typeof html !== "string") {
    return "";
  }
  if (isServer) {
    const { parseFragment, serialize } = await import("parse5");
    return serialize(parseFragment(html));
  }
  return html;
}
export {
  normalizeCmsHtml
};
//# sourceMappingURL=normalizeCmsHtml.js.map
