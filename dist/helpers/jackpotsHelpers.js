import { getUnityConfig } from "../core/registry.js";
import { useJackpots } from "../store/jackpots.js";
import { useUserInfo } from "../store/user/userInfo.js";
import { currencyView } from "./currencyHelper.js";
function jackpotPrizePool(jackpotData, subUntilFn) {
  if (jackpotData) {
    const prizeSumCent = jackpotData.levels.reduce((accum, levelData) => {
      return accum + levelData.amount_cents;
    }, 0);
    return currencyView(
      prizeSumCent,
      jackpotData.currency,
      null,
      subUntilFn(jackpotData.currency)
    );
  }
  return "0";
}
function prepareJackpotsBanners(bannerConfig) {
  const { t } = getUnityConfig("i18n");
  const { jackpotsList } = useJackpots();
  const { getSubunitsToUnitsByCode: subUntilFn } = useUserInfo();
  const jackpotOfBanner = jackpotsList.find(({ identifier }) => {
    return identifier === bannerConfig.id;
  });
  if (jackpotOfBanner) {
    const prizeSumCent = jackpotOfBanner.levels.reduce((accum, levelData) => {
      return accum + levelData.amount_cents;
    }, 0);
    const prizeView = currencyView(
      prizeSumCent,
      jackpotOfBanner.currency,
      null,
      subUntilFn(jackpotOfBanner.currency)
    );
    return {
      ...bannerConfig,
      title: {
        text: t(`JACKPOTS.ITEM.${jackpotOfBanner.identifier}.TITLE`)
      },
      description: {
        text: `Total prize pool ${prizeView}`,
        size: "medium"
      }
    };
  }
  return bannerConfig;
}
export {
  jackpotPrizePool,
  prepareJackpotsBanners
};
//# sourceMappingURL=jackpotsHelpers.js.map
