import { storeToRefs } from "pinia";
import { PromoType, STATUS_PROMO } from "../models/enums/tournaments.js";
import { useBannerStore } from "../store/banners.js";
import { useUserStatuses } from "../store/user/userStatuses.js";
function promoFilterAndSettings(promoList = [], type = PromoType.TOURNAMENT) {
  const userStatuses = useUserStatuses();
  const {
    banners
  } = storeToRefs(useBannerStore());
  if (!promoList.length) {
    return promoList;
  }
  return promoList.filter(({ group_ids: groupsId }) => {
    if (groupsId?.length) {
      return groupsId.some((groupId) => {
        return userStatuses.getUserGroups.includes(groupId);
      });
    }
    return true;
  }).map((promo) => {
    const banner = banners.value.find((item) => item.frontend_identifier?.includes(promo.frontend_identifier)) || {};
    return {
      ...promo,
      status: statusForTournament(promo),
      type,
      image: "image" in banner ? banner.image : void 0,
      file: banner
    };
  });
}
function statusForTournament(tour) {
  const startDate = new Date(tour.start_at);
  if (startDate.getTime() - Date.now() > 0) {
    return STATUS_PROMO.FUTURE;
  }
  if (new Date(tour.end_at).getTime() - Date.now() > 0) {
    return STATUS_PROMO.ACTIVE;
  }
  return STATUS_PROMO.ARCHIVE;
}
export {
  promoFilterAndSettings,
  statusForTournament
};
//# sourceMappingURL=promoHelpers.js.map
