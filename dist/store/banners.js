import { defineStore, storeToRefs } from "pinia";
import { ref, computed } from "vue";
import { BANNER_CATEGORY_JACKPOTS, BANNER_CATEGORY_131811_SHOW, BANNER_CATEGORY_131811__HIDE } from "../consts/banners.js";
import { useWelcomePack } from "../controllers/useWelcomePack.js";
import { getUnityConfig } from "../core/registry.js";
import "../helpers/dayjs.js";
import { prepareJackpotsBanners } from "../helpers/jackpotsHelpers.js";
import { useSettings } from "./settings.js";
import { useUserInfo } from "./user/userInfo.js";
import { useUserStatuses } from "./user/userStatuses.js";
import dayjs from "dayjs";
const weekdays = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const useBannerStore = defineStore("bannerStore", () => {
  const { getIsLogged, isCryptoUserCurrency } = storeToRefs(useUserInfo());
  const { getUserGroups } = storeToRefs(useUserStatuses());
  const banners = ref([]);
  const termsFiles = ref([]);
  const viewedGTMBanners = ref([]);
  const getBannersData = computed(() => {
    let bannersFilteredByConfigsFile = welcomePackBannersFilter(banners.value).filter(({ groups, liveTime }) => {
      if (liveTime) {
        const format = "DD/MM/YYYY HH:mm";
        const now = dayjs.utc();
        if (liveTime.days?.length && !liveTime.days.includes(weekdays[now.day()])) {
          return false;
        }
        const start = liveTime.start && dayjs.utc(liveTime.start, format);
        if (start && !now.isAfter(start)) {
          return false;
        }
        const end = liveTime.end && dayjs.utc(liveTime.end, format);
        if (end && now.isAfter(end)) {
          return false;
        }
      }
      if (groups?.length) {
        return groups.some((groupId) => {
          return getUserGroups.value?.includes(groupId);
        });
      }
      return true;
    });
    const { isCryptoDomain } = storeToRefs(useSettings());
    bannersFilteredByConfigsFile = bannersFilteredByConfigsFile.filter(getUnityConfig("banners").shouldDisplayRegistrationBanner({
      userIsLogged: getIsLogged.value,
      isCryptoDomain: isCryptoDomain.value,
      isCryptoUserCurrency: isCryptoUserCurrency.value
    }));
    return bannersFilteredByConfigsFile.map((banner) => {
      if (banner.categories.includes(BANNER_CATEGORY_JACKPOTS)) {
        return prepareJackpotsBanners(banner);
      }
      return banner;
    });
  });
  function welcomePackBannersFilter(bannersList = []) {
    const { showWelcomePack } = useWelcomePack();
    return bannersList.filter((bannerData) => {
      if (showWelcomePack.value) {
        return bannerData.categories.includes(BANNER_CATEGORY_131811_SHOW) || !bannerData.categories.includes(BANNER_CATEGORY_131811__HIDE);
      }
      return !bannerData.categories.includes(BANNER_CATEGORY_131811_SHOW);
    });
  }
  function setBanners(list) {
    banners.value = list;
  }
  function setViewedGTMBanners(items) {
    viewedGTMBanners.value.push(items);
  }
  function clearViewedGTMBanners() {
    viewedGTMBanners.value = [];
  }
  function setTermsFiles(files) {
    termsFiles.value = files;
  }
  return {
    setTermsFiles,
    setBanners,
    banners,
    termsFiles,
    getBannersData,
    viewedGTMBanners,
    setViewedGTMBanners,
    clearViewedGTMBanners
  };
});
export {
  useBannerStore
};
//# sourceMappingURL=banners.js.map
