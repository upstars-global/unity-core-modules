import { storeToRefs } from "pinia";
import { computed, watchEffect } from "vue";

import { getUnityConfig } from "../core/registry";
import { wait } from "../helpers/functionsHelper";
import { useUserInfo } from "../store/user/userInfo";
import { useUserStatuses } from "../store/user/userStatuses";
import { StagController } from "./StagController";

type StagIdWelcomePack = string | number;

export type IWaitingShowWelcomePack = Promise<StagIdWelcomePack | null>;

export const useWelcomePack = () => {
    const { getIsLogged, getDataIsLoaded } = storeToRefs(useUserInfo());

    const nameForWelcomePackByUserStatus = computed<StagIdWelcomePack | null>(() => {
        const { getUserStatuses } = useUserStatuses();
        const { welcomePackStagIds } = getUnityConfig("stag");
        return getUserStatuses.find(({ name }) => {
            return welcomePackStagIds[name];
        })?.name || null;
    });

    const nameForWelcomePackByStagId = computed<StagIdWelcomePack | null>(() => {
        const stagInfo = StagController.getStagInfo();
        const { welcomePackStagIds } = getUnityConfig("stag");

        return (stagInfo?.stagId && welcomePackStagIds[stagInfo.stagId]) ? stagInfo?.stagId : null;
    });

    const showWelcomePack = computed<StagIdWelcomePack | null>(() => {
        if (getIsLogged.value) {
            return nameForWelcomePackByUserStatus.value;
        }
        return nameForWelcomePackByStagId.value;
    });

    function waitingShowWelcomePack(): IWaitingShowWelcomePack {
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
        waitingShowWelcomePack,
    };
};
