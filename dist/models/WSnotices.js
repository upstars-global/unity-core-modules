var WSNotificationName = /* @__PURE__ */ ((WSNotificationName2) => {
  WSNotificationName2["PERSONAL_NOTIFICATIONS"] = "personal_notifications";
  WSNotificationName2["TOURNAMENT_NOTIFICATIONS"] = "tournament_notifications";
  WSNotificationName2["PAYMENTS_CHANGES"] = "payments_changes";
  WSNotificationName2["BONUSES_CHANGES"] = "bonuses_changes";
  WSNotificationName2["FREESPINS_CHANGES"] = "freespins_changes";
  return WSNotificationName2;
})(WSNotificationName || {});
var WSBettingNotificationName = /* @__PURE__ */ ((WSBettingNotificationName2) => {
  WSBettingNotificationName2["BONUS_ISSUED"] = "bonus_issued";
  return WSBettingNotificationName2;
})(WSBettingNotificationName || {});
var EventsNotice = /* @__PURE__ */ ((EventsNotice2) => {
  EventsNotice2["TOURNAMENT_STARTED"] = "tournament_started";
  EventsNotice2["PLAYER_JOINED_LEADERBOARD"] = "player_joined_leaderboard";
  EventsNotice2["PLAYER_KICKED_FROM_LEADERBOARD"] = "player_kicked_from_leaderboard";
  EventsNotice2["TOURNAMENT_STARTS_SOON"] = "tournament_starts_soon";
  return EventsNotice2;
})(EventsNotice || {});
export {
  EventsNotice,
  WSBettingNotificationName,
  WSNotificationName
};
//# sourceMappingURL=WSnotices.js.map
