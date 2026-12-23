class ScriptLoadError extends Error {
  config;
  response;
  constructor(url, status = "failed_to_load") {
    super(`Failed to load script: ${url}`);
    this.config = { url };
    this.response = { status };
  }
}
function wait(duration) {
  return new Promise((resolve) => {
    return setTimeout(resolve, duration);
  });
}
function addScript(src, { defer = true, async = true } = {}, callback = () => {
}) {
  if (typeof document === "undefined") {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.async = async;
    script.defer = defer;
    script.type = "text/javascript";
    script.src = src;
    document.head.appendChild(script);
    script.onload = () => {
      callback();
      resolve();
    };
    script.onerror = () => {
      reject(new ScriptLoadError(src, "failed_to_load"));
    };
  });
}
export {
  addScript,
  wait
};
//# sourceMappingURL=functionsHelper.js.map
