const SCRIPT_RELOAD_INTER = 60 * 60 * 1e3;
const LOCALSTORAGE_KEY = "valdemoro_timeout";
function pingValdemoro(config) {
  const script = document.createElement("script");
  script.async = true;
  script.type = "text/javascript";
  script.src = config.src;
  document.head.appendChild(script);
  localStorage.setItem(LOCALSTORAGE_KEY, String(Number(/* @__PURE__ */ new Date())));
  setTimeout(() => {
    document.head.removeChild(script);
    pingValdemoro(config);
  }, SCRIPT_RELOAD_INTER);
}
function init(config) {
  const localTimeout = localStorage.getItem(LOCALSTORAGE_KEY);
  if (localTimeout) {
    setTimeout(() => {
      pingValdemoro(config);
    }, Number(localTimeout) - Number(/* @__PURE__ */ new Date()) + SCRIPT_RELOAD_INTER);
  } else {
    pingValdemoro(config);
  }
}
const ValdemoroController = {
  init
};
export {
  ValdemoroController
};
//# sourceMappingURL=ValdemoroController.js.map
