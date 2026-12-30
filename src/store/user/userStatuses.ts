import { defineStore, storeToRefs } from "pinia";
import { computed, ref } from "vue";

import { getUnityConfig } from "../../core/registry";
import type { ILevel } from "../../models/levels";
import type { IUserStatus, UserGroup } from "../../models/user";
import { IVipManager } from "../../models/vipManagers";
import { useLevelsStore } from "../levels/levelsStore";
import { useUserInfo } from "./userInfo";

export const useUserStatuses = defineStore("userStatuses", () => {
    const userStore = useUserInfo();
    const { getUserInfo } = storeToRefs(userStore);
    const userManager = ref<IVipManager | null>(null);
    const socialNetworkAuthGroups = ref<number[]>([]);
    const availableBonuses = ref<boolean | null>(null);

    const getUserLevelInfo = computed<ILevel>(() => {
        const levelsStore = useLevelsStore();
        const { id } = getUserInfo.value?.statuses?.find((group) => {
            return !Number(group.id);
        }) || {} as IUserStatus;

        if (!id) {
            return {} as ILevel;
        }

        // @ts-expect-error -- TS2345: Argument of type 'string | number' is not assignable to parameter of type 'string'.
        return levelsStore.getLevelsById(id);
    });

    const getUserStatuses = computed<IUserStatus[]>(() => {
        return getUserInfo.value.statuses;
    });
    const getUserGroups = computed<UserGroup[]>(() => {
        return getUserStatuses.value.map((group: IUserStatus) => {
            return Number(group.id) || group.id;
        });
    });

    const isUserTester = computed<boolean>(() => {
        return getUserGroups.value.includes(getUnityConfig("userStatuses").testGroupId);
    });

    const isMultiAccount = computed<boolean>(() => {
        if (availableBonuses.value === null) {
            return false;
        }

        return !availableBonuses.value;
    });

    const userVipGroup = computed<UserGroup | undefined>(() => {
        return getUnityConfig("userStatuses").vipGroups.find((group) => getUserGroups.value.includes(group));
    });

    const isVip = computed<boolean>(() => Boolean(userVipGroup.value));

    const userVipStatus = computed<string | null>(() => {
        return userVipGroup.value ? getUnityConfig("userStatuses").vipClubStatuses[userVipGroup.value] : null;
    });

    const getUserLevelId = computed(() => {
        return getUnityConfig("userStatuses").allLevels.find((level) => getUserGroups.value.includes(level));
    });

    const isDiamond = computed<boolean>(() => {
        return userVipGroup.value !== undefined && userVipGroup.value === getUnityConfig("userStatuses").diamondGroup;
    });

    const isRegisteredViaSocialNetwork = computed<boolean>(() => {
        return socialNetworkAuthGroups.value.some((status: number) => getUserGroups.value.includes(status));
    });

    const getUserManager = computed(() => {
        return userManager.value;
    });

    function setUserManager(manager: IVipManager) {
        userManager.value = manager;
    }

    function clearUserManager() {
        userManager.value = null;
    }

    function setSocialNetworkAuthGroups(groups: number[]) {
        socialNetworkAuthGroups.value = groups;
    }

    function setAvailableBonuses(value: boolean) {
        availableBonuses.value = value;
    }

    return {
        getUserLevelInfo,
        getUserStatuses,
        getUserGroups,
        isUserTester,
        isMultiAccount,
        isVip,
        isDiamond,
        userManager,
        getUserManager,
        setUserManager,
        userVipStatus,
        userVipGroup,
        isRegisteredViaSocialNetwork,
        getUserLevelId,
        setSocialNetworkAuthGroups,
        clearUserManager,
        setAvailableBonuses,
    };
});
