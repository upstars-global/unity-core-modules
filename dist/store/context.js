import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { promiseMemoizer } from "../helpers/promiseHelpers.js";
import { getClientContext } from "../services/api/requests/context.js";
const useContextStore = defineStore("context", () => {
  const context = ref();
  const pending = ref(false);
  const getContext = promiseMemoizer(async () => {
    if (!context.value) {
      pending.value = true;
      context.value = await getClientContext();
      pending.value = false;
    }
    return context.value;
  });
  return {
    getContext,
    context,
    pending: computed(() => pending.value),
    isBotUA: computed(() => context.value?.isBot)
  };
});
export {
  useContextStore
};
//# sourceMappingURL=context.js.map
