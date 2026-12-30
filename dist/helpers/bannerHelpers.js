import { STATUS_PROMO } from "../models/enums/tournaments.js";
const getCssGradient = (gradient) => {
  const {
    colorLeft,
    colorLeftCenter,
    colorRightCenter,
    colorRight
  } = gradient || {};
  const extendedGradient = {
    background: `linear-gradient(
                    270deg,
                    ${colorLeft} 0%,
                    ${colorLeft} calc(50% - 1500px),
                    ${colorLeftCenter} calc(50% - 750px),
                    ${colorRightCenter} calc(50% + 750px),
                    ${colorRight} calc(50% + 1500px),
                    ${colorRight} 100%
              )`.replace(/\n/g, "")
  };
  const shortGradient = {
    background: `linear-gradient(to right, ${colorRight}, ${colorLeft})`
  };
  return {
    extendedGradient,
    shortGradient
  };
};
const TYPE_ACTION_BUTTON = {
  TOURNAMENTS: "tournaments",
  LOTTERY: "lottery"
};
function getActionsByStatus(list = [], frontId) {
  return [...list].sort(({ status }) => {
    switch (status) {
      case STATUS_PROMO.ACTIVE:
        return -1;
      case STATUS_PROMO.FUTURE:
        return 0;
      case STATUS_PROMO.ARCHIVE:
        return 1;
      default:
        return 0;
    }
  }).find(({ frontend_identifier: actionFrontId }) => {
    return actionFrontId === frontId;
  });
}
function isSameHost(url) {
  try {
    const host = new URL(url);
    return host.hostname === location.hostname;
  } catch (e) {
    return true;
  }
}
function sortBanners(list, sortBy) {
  if (!Array.isArray(list) || !list.length || !sortBy) {
    return list;
  }
  return list.slice().sort((prev, next) => {
    const prevOrder = prev?.order?.[sortBy] ?? Infinity;
    const nextOrder = next?.order?.[sortBy] ?? Infinity;
    return prevOrder - nextOrder;
  });
}
export {
  TYPE_ACTION_BUTTON,
  getActionsByStatus,
  getCssGradient,
  isSameHost,
  sortBanners
};
//# sourceMappingURL=bannerHelpers.js.map
