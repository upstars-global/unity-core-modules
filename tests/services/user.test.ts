import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { computed, reactive, ref } from "vue";

import { log } from "../../src/controllers/Logger";
import type { IPlayerFieldsInfo } from "../../src/models/common";
import { EnumFormFields } from "../../src/models/common";
import type { IUserStatus } from "../../src/models/user";
import * as playerRequests from "../../src/services/api/requests/player";
import { updateLocale } from "../../src/services/localization";
import {
    changeUserToGroup,
    checkUserState,
    loadPlayerFieldsInfo,
    loadUserProfile,
    restorePasswordRequest,
    sendFreshChatRestoreId,
} from "../../src/services/user";

const changeUserToGroupMock = vi.fn();
const useUserInfoMock = {
    addUserGroup: vi.fn(),
    removeUserGroup: vi.fn(),
    setFreshChatRestoreId: vi.fn((id: string) => {
        freshchatRestoreId.value = id;
    }),
    setFreshChatRestoreIdLoaded: vi.fn((status: boolean = true) => {
        freshchatRestoreIdLoaded.value = status;
    }),
    updateUserInfo: vi.fn(),
    toggleUserIsLogged: vi.fn(),
    setUserData: vi.fn(),
    setUserInfoSavedFlag: vi.fn(),
};

const defaultUser = () => ({
    id: 2,
    user_id: "user-1",
    state: null as string | null,
    postal_code: "H1A1A1",
    country: "CA",
});

const userInfoRef = ref(defaultUser());
const freshchatRestoreIdLoaded = ref(true);
const freshchatRestoreId = ref("");
let userStatuses: IUserStatus[] = [];

vi.mock("../../src/store/user/userInfo", () => ({
    useUserInfo: vi.fn(() => ({
        info: { id: userInfoRef.value.id },
        getUserInfo: userInfoRef,
        getFreshChatRestoreIdLoaded: freshchatRestoreIdLoaded,
        getFreshChatRestoreId: freshchatRestoreId,
        ...useUserInfoMock,
    })),
}));

vi.mock("../../src/store/user/userStatuses", () => ({
    useUserStatuses: vi.fn(() =>
        reactive({
            getUserGroups: computed(() => userStatuses.map(({ id }) => Number(id) || id)),
            getUserStatuses: computed(() => userStatuses),
            changeUserToGroup: changeUserToGroupMock,
        }),
    ),
}));

const playerFieldsInfo = ref<IPlayerFieldsInfo | undefined>(undefined);
const setPlayerFieldsInfoMock = vi.fn((data: IPlayerFieldsInfo) => {
    playerFieldsInfo.value = data;
});
const getFieldsTypeMock = vi.fn();

vi.mock("../../src/store/common", () => ({
    useCommon: vi.fn(() => ({
        playerFieldsInfo,
        setPlayerFieldsInfo: setPlayerFieldsInfoMock,
        getFieldsType: getFieldsTypeMock,
    })),
}));

vi.mock("../../src/services/api/requests/player", () => ({
    changePlayerGroup: vi.fn(),
    loadPlayerFieldsInfoRequest: vi.fn(),
    restorePasswordRequestReq: vi.fn(),
    sendFreshChatRestoreIdReq: vi.fn(),
    sendUserDataReq: vi.fn(),
    loadUserProfileReq: vi.fn(),
    loadAvailableBonusesReq: vi.fn(),
    loadFreshChatRestoreIdReq: vi.fn(),
}));

vi.mock("../../src/services/localization", () => ({
    updateLocale: vi.fn(),
}));

vi.mock("../../src/controllers/CustomerIO", () => ({
    cioIdentifyUser: vi.fn(),
}));

vi.mock("../../src/controllers/Logger", () => ({
    log: { error: vi.fn() },
}));

vi.mock("@theme/configs/stateFieldConfig", () => ({
    getStateByCounty: vi.fn(() => "QC"),
}));

describe("user service helpers", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
        vi.clearAllMocks();
        userStatuses = [];
        userInfoRef.value = defaultUser();
        freshchatRestoreIdLoaded.value = true;
        freshchatRestoreId.value = "";
        playerFieldsInfo.value = undefined;
        getFieldsTypeMock.mockReset();
        vi.mocked(playerRequests.loadPlayerFieldsInfoRequest).mockResolvedValue(undefined as unknown as IPlayerFieldsInfo);
        vi.mocked(playerRequests.sendUserDataReq).mockResolvedValue({ status: 200 } as never);
    });

    it.each([ 422, 429 ])("preserves the password reset response for HTTP %i", async (status) => {
        const response = { status, data: status === 429 ? "Too Many Requests" : { errors: { email: ["invalid"] } } };
        vi.mocked(playerRequests.restorePasswordRequestReq).mockRejectedValueOnce(response);

        await expect(restorePasswordRequest({ user: { email: "user@example.com" } })).rejects.toBe(response);
    });

    describe("changeUserToGroup", () => {
        it.each([ [ 1401, "1401" ], [ "1401", 1401 ] ])("does not add %j when %j is already in the profile", async (addId, currentId) => {
            userStatuses = [ { id: currentId, name: "PWA" } ];

            await changeUserToGroup(addId);

            expect(useUserInfoMock.addUserGroup).not.toHaveBeenCalled();
            expect(playerRequests.changePlayerGroup).not.toHaveBeenCalled();
        });

        it.each([ 1401, "1401" ])("replaces a group from the profile using %j for removal", async (removeId) => {
            userStatuses = [ { id: "1401", name: "PWA" } ];

            await changeUserToGroup("pick:next", removeId);

            expect(useUserInfoMock.addUserGroup).toHaveBeenCalledExactlyOnceWith({ id: "pick:next", name: "pick:next" });
            expect(useUserInfoMock.removeUserGroup).toHaveBeenCalledExactlyOnceWith({ id: removeId, name: removeId });
            expect(playerRequests.changePlayerGroup).toHaveBeenCalledExactlyOnceWith("pick:next", removeId);
        });

        it("skips a swap between number and string forms of the same group", async () => {
            userStatuses = [ { id: "1401", name: "PWA" } ];

            await changeUserToGroup("1401", 1401);

            expect(log.error).toHaveBeenCalledWith("CHANGE_PLAYER_GROUP_SAME_PARAMS", {
                groupForAdding: "1401",
                groupForRemoving: "1401",
            });
            expect(useUserInfoMock.addUserGroup).not.toHaveBeenCalled();
            expect(useUserInfoMock.removeUserGroup).not.toHaveBeenCalled();
            expect(playerRequests.changePlayerGroup).not.toHaveBeenCalled();
        });

        it("adds a missing group passed as a string", async () => {
            userStatuses = [ { id: "pick:current", name: "Current gift" } ];

            await changeUserToGroup("1401");

            expect(useUserInfoMock.addUserGroup).toHaveBeenCalledExactlyOnceWith({ id: "1401", name: "1401" });
            expect(useUserInfoMock.removeUserGroup).not.toHaveBeenCalled();
            expect(playerRequests.changePlayerGroup).toHaveBeenCalledExactlyOnceWith("1401", null);
        });
    });

    describe("loadPlayerFieldsInfo", () => {
        it("returns cached fields when already loaded and not reloading", async () => {
            const cached: IPlayerFieldsInfo = {
                fields: [],
                contexts: {} as IPlayerFieldsInfo["contexts"],
            };
            playerFieldsInfo.value = cached;

            const result = await loadPlayerFieldsInfo();

            expect(result).toStrictEqual(cached);
            expect(playerRequests.loadPlayerFieldsInfoRequest).not.toHaveBeenCalled();
        });

        it("fetches and stores fields when reload is true", async () => {
            const fetched: IPlayerFieldsInfo = {
                fields: [ { field: EnumFormFields.state, type: "text" } ],
                contexts: {} as IPlayerFieldsInfo["contexts"],
            };
            vi.mocked(playerRequests.loadPlayerFieldsInfoRequest).mockResolvedValue(fetched);

            await loadPlayerFieldsInfo({ reload: true });

            expect(playerRequests.loadPlayerFieldsInfoRequest).toHaveBeenCalled();
            expect(setPlayerFieldsInfoMock).toHaveBeenCalledWith(fetched);
            expect(playerFieldsInfo.value).toStrictEqual(fetched);
        });
    });

    describe("sendFreshChatRestoreId", () => {
        it("skips request when restore id not yet loaded", async () => {
            freshchatRestoreIdLoaded.value = false;

            await sendFreshChatRestoreId("RID", "project");

            expect(playerRequests.sendFreshChatRestoreIdReq).not.toHaveBeenCalled();
            expect(useUserInfoMock.setFreshChatRestoreId).not.toHaveBeenCalled();
        });

        it("updates restore id and sends request when allowed", async () => {
            freshchatRestoreIdLoaded.value = true;
            freshchatRestoreId.value = "old";

            await sendFreshChatRestoreId("NEW", "project");

            expect(useUserInfoMock.setFreshChatRestoreId).toHaveBeenCalledWith("NEW");
            expect(useUserInfoMock.setFreshChatRestoreIdLoaded).toHaveBeenCalled();
            expect(playerRequests.sendFreshChatRestoreIdReq).toHaveBeenCalledWith("user-1", "NEW", "project");
        });
    });

    describe("checkUserState", () => {
        it("sends state update when config exists and state is missing", async () => {
            getFieldsTypeMock.mockReturnValue({ field: EnumFormFields.state, type: "text" });
            userInfoRef.value = {
                ...userInfoRef.value,
                state: null,
                postal_code: "H1A1A1",
                country: "CA",
            };

            await checkUserState();

            expect(playerRequests.sendUserDataReq).toHaveBeenCalledWith({
                context: "edition",
                player: { state: "QC" },
            });
        });

        it("skips state update when config missing", async () => {
            getFieldsTypeMock.mockReturnValue(undefined);

            await checkUserState();

            expect(playerRequests.sendUserDataReq).not.toHaveBeenCalled();
        });
    });

    describe("loadUserProfile", () => {
        const mockProfileLanguage = (language: string) => {
            vi.mocked(playerRequests.loadUserProfileReq).mockResolvedValue({
                data: { ...defaultUser(), language },
            } as never);
        };

        it("switches to the profile locale when it is available", async () => {
            mockProfileLanguage("en-IE");

            await loadUserProfile({ reload: true });

            expect(updateLocale).toHaveBeenCalledWith(expect.objectContaining({ lang: "en-IE" }));
            expect(useUserInfoMock.toggleUserIsLogged).toHaveBeenCalledWith(true);
        });

        it("keeps the current locale when the profile locale is not available", async () => {
            mockProfileLanguage("el");

            await loadUserProfile({ reload: true });

            expect(updateLocale).not.toHaveBeenCalled();
            expect(useUserInfoMock.toggleUserIsLogged).toHaveBeenCalledWith(true);
        });

        it("does not update the locale when the profile locale is already active", async () => {
            mockProfileLanguage("en");

            await loadUserProfile({ reload: true });

            expect(updateLocale).not.toHaveBeenCalled();
        });
    });
});
