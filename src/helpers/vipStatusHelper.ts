import { getUnityConfig } from "../core/registry";

// @ts-expect-error -- TS7006: Parameter 'userInfo' implicitly has an 'any' type.
export default (userInfo) => {
    const { statusLabels, backofficeProfileLink } = getUnityConfig("userStatuses");
    let userName = " Visitor ";
    if (userInfo.first_name || userInfo.last_name) {
        userName = `${userInfo.first_name} ${userInfo.last_name}`;
    } else if (userInfo.email) {
        userName = userInfo.email.split("@")[0];
    }
    const groupIds = Object.keys(statusLabels);
    // @ts-expect-error -- TS7031: Binding element 'id' implicitly has an 'any' type.
    const userHasVipStatus = userInfo.statuses?.find(({ id }) => {
        return groupIds.includes(id);
    });

    if (userHasVipStatus) {
        userName = `[${statusLabels[userHasVipStatus.id]}] ${userName}`;
    }

    return {
        userName,
        status: userHasVipStatus,
        linkProfile: backofficeProfileLink + userInfo.id,
    };
};
