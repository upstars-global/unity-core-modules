function debounce(func, ms = 200) {
  let timer = null;
  return (...args) => {
    const onComplete = () => {
      func.apply(this, args);
      timer = null;
    };
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(onComplete, ms);
  };
}
export {
  debounce
};
//# sourceMappingURL=DebounceHelper.js.map
