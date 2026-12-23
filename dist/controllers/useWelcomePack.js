import { storeToRefs } from "pinia";
import { computed, watchEffect } from "vue";
import { getUnityConfig } from "../core/registry.js";
import { wait } from "../helpers/functionsHelper.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { useUserStatuses } from "../store/user/userStatuses.js";
import { StagController } from "./StagController.js";
const useWelcomePack = () => {
  const { getIsLogged, getDataIsLoaded } = storeToRefs(useUserInfo());
  const nameForWelcomePackByUserStatus = computed(() => {
    const { getUserStatuses } = useUserStatuses();
    const { welcomePackStagIds } = getUnityConfig("stag");
    return getUserStatuses.find(({ name }) => {
      return welcomePackStagIds[name];
    })?.name || null;
  });
  const nameForWelcomePackByStagId = computed(() => {
    const stagInfo = StagController.getStagInfo();
    const { welcomePackStagIds } = getUnityConfig("stag");
    return stagInfo?.stagId && welcomePackStagIds[stagInfo.stagId] ? stagInfo?.stagId : null;
  });
  const showWelcomePack = computed(() => {
    if (getIsLogged.value) {
      return nameForWelcomePackByUserStatus.value;
    }
    return nameForWelcomePackByStagId.value;
  });
  function waitingShowWelcomePack() {
    return new Promise((resolve) => {
      watchEffect(async () => {
        if (getDataIsLoaded.value) {
          resolve(showWelcomePack.value);
        } else {
          await wait(100);
          return await waitingShowWelcomePack();
        }
      });
    });
  }
  return {
    showWelcomePack,
    waitingShowWelcomePack
  };
};
export {
  useWelcomePack
};
//# sourceMappingURL=useWelcomePack.js.map
