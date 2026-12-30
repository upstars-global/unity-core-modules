const random = (min, max) => {
  const minInteger = Math.ceil(min);
  const maxInteger = Math.floor(max);
  return Math.floor(Math.random() * (maxInteger - minInteger + 1)) + minInteger;
};
export {
  random
};
//# sourceMappingURL=random.js.map
