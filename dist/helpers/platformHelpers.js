function isAndroidUserAgent(uaHints) {
  if (!uaHints) {
    return false;
  }
  if (uaHints.os) {
    return uaHints.os?.name === "Android";
  }
  return /Android/i.test(uaHints.ua);
}
function isIOSUserAgent(uaHints) {
  if (!uaHints) {
    return false;
  }
  if (uaHints.os) {
    return uaHints.os?.name === "iOS";
  }
  if (uaHints.device?.model) {
    return ["iPad", "iPhone", "iPod"].includes(uaHints.device.model);
  }
  return /iPhone|iPad|iPod/i.test(uaHints.ua);
}
function getBrowserName(uaHints) {
  return uaHints.browser?.name;
}
export {
  getBrowserName,
  isAndroidUserAgent,
  isIOSUserAgent
};
//# sourceMappingURL=platformHelpers.js.map
