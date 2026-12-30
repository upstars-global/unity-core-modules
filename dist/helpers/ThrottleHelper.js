function throttle(func, wait = 1e3, immediate = true) {
  let timeout = null;
  if (typeof func !== "function") {
    throw new TypeError("Expected a function");
  }
  return function(...args) {
    const context = this;
    const later = function() {
      timeout = null;
      if (!immediate) {
        func.apply(context, args);
      }
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) {
      func.apply(context, args);
    }
  };
}
export {
  throttle
};
//# sourceMappingURL=ThrottleHelper.js.map
