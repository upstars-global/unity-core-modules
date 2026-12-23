import { defineStore } from "pinia";
import { ref } from "vue";
import { getUnityConfig } from "../core/registry.js";
import bodyDisableScroll from "../helpers/bodyDisableScroll.js";
import { EventBus } from "../plugins/EventBus.js";
const useUIStore = defineStore("UI", () => {
  const showModal = ref(false);
  const modals = ref([]);
  const colorTheme = ref(getUnityConfig("app").theme);
  const isThemeDark = ref(colorTheme.value === "theme-dark");
  const isNotifySidebarOpen = ref(false);
  function setNotifySidebarOpen(value) {
    isNotifySidebarOpen.value = value;
  }
  function setShowModal(options) {
    const modalIsOpen = modals.value.some((modal) => {
      return modal.name === options.name;
    });
    if (!modalIsOpen) {
      showModal.value = true;
      modals.value.push(options);
      bodyDisableScroll(true);
    }
  }
  function closeModal({ name, immediate = false, ...args }) {
    const index = modals.value.findIndex((modal) => {
      return modal.name === name;
    });
    if (index >= 0) {
      modals.value.splice(index, 1);
    }
    if (modals.value.length === 0) {
      if (immediate) {
        showModal.value = false;
      } else {
        setTimeout(() => {
          if (modals.value.length === 0) {
            showModal.value = false;
          }
        }, 100);
      }
      bodyDisableScroll(false);
    }
    EventBus.$emit("modal.closed", name, { ...args });
  }
  return {
    isNotifySidebarOpen,
    colorTheme,
    modals,
    showModal,
    isThemeDark,
    setShowModal,
    closeModal,
    setNotifySidebarOpen
  };
});
export {
  useUIStore
};
//# sourceMappingURL=ui.js.map
