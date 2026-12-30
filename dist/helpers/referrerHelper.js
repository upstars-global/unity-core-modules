import { REFERRER_COOKIE_NAME } from "../consts/stag.js";
import { CookieController } from "../controllers/CookieController.js";
import { isServer } from "./ssrHelpers.js";
const getDocumentReferrer = () => {
  if (isServer) {
    return;
  }
  return document.referrer || CookieController.get(REFERRER_COOKIE_NAME);
};
const getReferrerHostname = (referrer) => {
  try {
    return new URL(referrer).hostname;
  } catch {
    return referrer;
  }
};
const getAIReferrer = (queryParams) => {
  const regexUTM = /^(chatgpt|openai|gemini|bard|perplexity|claude|copilot|mistral|llama|ai21|grok|deepseek|qwen)(\.com)?(_ai)?$/;
  const regexRef = /chat\.openai\.com|chatgpt\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|chat\.mistral\.ai|x\.ai/;
  const utmSourceQuery = queryParams?.get("utm_source");
  const referrer = getDocumentReferrer();
  return utmSourceQuery?.match(regexUTM)?.[0] || referrer?.match(regexRef)?.[0];
};
export {
  getAIReferrer,
  getDocumentReferrer,
  getReferrerHostname
};
//# sourceMappingURL=referrerHelper.js.map
