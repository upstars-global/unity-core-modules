const UNITY_CONFIG_DEFAULTS = {
  disabledCurrencies: [],
  referralStag: void 0
};
let projectConfig = null;
let adapterLoaders = {};
const adapterCache = /* @__PURE__ */ new Map();
function setUnityConfig(config) {
  projectConfig = { ...UNITY_CONFIG_DEFAULTS, ...config };
}
function setUnityAdapters(loaders) {
  adapterLoaders = { ...loaders };
  adapterCache.clear();
}
function isUnityCoreInitialized() {
  return projectConfig !== null;
}
function getUnityConfig(slice) {
  if (!projectConfig) {
    throw new Error(`[unity-core] getUnityConfig("${String(slice)}") called before createUnityCore()`);
  }
  if (!(slice in projectConfig)) {
    throw new Error(`[unity-core] config slice "${String(slice)}" is not registered`);
  }
  return projectConfig[slice];
}
function getUnityAdapter(name) {
  const cached = adapterCache.get(name);
  if (cached) {
    return cached;
  }
  const loader = adapterLoaders[name];
  if (!loader) {
    return Promise.reject(new Error(`[unity-core] adapter "${String(name)}" is not registered in createUnityCore()`));
  }
  const pending = Promise.resolve().then(() => loader()).catch((error) => {
    adapterCache.delete(name);
    throw error;
  });
  adapterCache.set(name, pending);
  return pending;
}
function resetUnityCore() {
  projectConfig = null;
  adapterLoaders = {};
  adapterCache.clear();
}
export {
  UNITY_CONFIG_DEFAULTS,
  getUnityAdapter,
  getUnityConfig,
  isUnityCoreInitialized,
  resetUnityCore,
  setUnityAdapters,
  setUnityConfig
};
//# sourceMappingURL=registry.js.map
