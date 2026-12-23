import { ref, onMounted, watch, onScopeDispose } from "vue";
import { isServer } from "../helpers/ssrHelpers.js";
import { log } from "./Logger.js";
const smarticoPopupSuspenders = /* @__PURE__ */ new Set();
function getSmartico() {
  return isServer ? void 0 : window._smartico;
}
function useSmartico() {
  function setSmarticoUser(userId, language) {
    if (!isServer) {
      if (window._smartico_user_id !== userId) {
        smarticoIdentified.value = false;
      }
      window._smartico_user_id = userId;
      window._smartico_language = language;
      window._smartico?.changeLanguage(language);
    }
  }
  function clearSmarticoUser() {
    if (!isServer) {
      smarticoIdentified.value = false;
      window._smartico_user_id = null;
      window._smartico_language = null;
    }
  }
  function updateSmarticoUser(userId, userLanguage) {
    if (userId && userLanguage) {
      setSmarticoUser(userId, userLanguage);
    } else {
      clearSmarticoUser();
    }
  }
  function suspendSmarticoPopups(suspend) {
    if (!isServer && window._smartico_user_id) {
      window._smartico?.suspendPopups(suspend);
    }
  }
  function suspendSmarticoInbox(suspend) {
    if (!isServer) {
      window._smartico?.suspendInbox(suspend);
    }
  }
  function executeSmarticoAction(action) {
    if (!isServer && action) {
      window._smartico?.dp(action);
    }
  }
  function setSmarticoPopupsSuspendedBy(source, suspend) {
    if (suspend) {
      smarticoPopupSuspenders.add(source);
    } else {
      smarticoPopupSuspenders.delete(source);
    }
    suspendSmarticoPopups(smarticoPopupSuspenders.size > 0);
  }
  function addSmarticoIdentifyListener(callback) {
    const smartico = getSmartico();
    if (smartico?.on) {
      smartico.on("identify", callback);
    } else {
      const smarticoQueue = smartico;
      if (typeof smarticoQueue === "function") {
        smarticoQueue("on", "identify", callback);
      }
    }
  }
  function removeSmarticoIdentifyListener(callback) {
    const smartico = getSmartico();
    if (smartico?.off) {
      smartico.off("identify", callback);
    } else {
      const smarticoQueue = smartico;
      if (typeof smarticoQueue === "function") {
        smarticoQueue("off", "identify", callback);
      }
    }
  }
  return {
    addSmarticoIdentifyListener,
    executeSmarticoAction,
    handleSmarticoIdentify,
    trackSmarticoAction,
    removeSmarticoIdentifyListener,
    setSmarticoPopupsSuspendedBy,
    suspendSmarticoInbox,
    suspendSmarticoPopups,
    updateSmarticoUser
  };
}
const smarticoIdentified = ref(false);
function handleSmarticoIdentify(errorCode) {
  if (!isServer) {
    smarticoIdentified.value = errorCode === 0 && Boolean(window._smartico_user_id);
  }
}
function trackSmarticoAction(name, payload) {
  if (isServer || !smarticoIdentified.value || !window._smartico_user_id) {
    return;
  }
  try {
    getSmartico()?.action(name, payload);
  } catch (error) {
    log.error("SMARTICO_CLIENT_ACTION_ERROR", error);
  }
}
function useSmarticoView(getAction, getViewKey = () => "") {
  let stop;
  onMounted(() => {
    stop = watch(
      () => JSON.stringify([smarticoIdentified.value, getViewKey(), getAction()]),
      () => {
        const action = getAction();
        if (smarticoIdentified.value && action) {
          trackSmarticoAction(action.name, action.payload);
        }
      },
      { immediate: true }
    );
  });
  onScopeDispose(() => stop?.());
}
export {
  getSmartico,
  handleSmarticoIdentify,
  trackSmarticoAction,
  useSmartico,
  useSmarticoView
};
//# sourceMappingURL=Smartico.js.map
