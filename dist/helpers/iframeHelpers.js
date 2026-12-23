import { wait } from "./functionsHelper.js";
function inIframe() {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    return window.self !== window.top;
  } catch (e) {
    return true;
  }
}
var PostMessagesType = /* @__PURE__ */ ((PostMessagesType2) => {
  PostMessagesType2["close"] = "close";
  PostMessagesType2["redirect"] = "redirect";
  PostMessagesType2["refresh_user"] = "refresh_user";
  return PostMessagesType2;
})(PostMessagesType || {});
async function sendPostMessageToParent(messageType, payload, waitTime = 0) {
  const formInFrame = inIframe();
  if (formInFrame) {
    const message = {
      type: messageType,
      ...payload ? { payload } : {}
    };
    console.log("postMessage", JSON.stringify(message, null, 2));
    window.parent.postMessage(message, "*");
    await wait(waitTime);
  }
}
export {
  PostMessagesType,
  inIframe,
  sendPostMessageToParent
};
//# sourceMappingURL=iframeHelpers.js.map
