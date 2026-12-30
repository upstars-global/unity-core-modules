import { setUnityConfig, setUnityAdapters } from "./registry.js";
function createUnityCore({ config, adapters = {} }) {
  setUnityConfig(config);
  setUnityAdapters(adapters);
  return () => {
  };
}
export {
  createUnityCore
};
//# sourceMappingURL=createUnityCore.js.map
