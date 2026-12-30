var PromoType = /* @__PURE__ */ ((PromoType2) => {
  PromoType2["TOURNAMENT"] = "tournament";
  PromoType2["LOTTERY"] = "lottery";
  PromoType2["PRODUCERS"] = "producers";
  PromoType2["QUEST"] = "quest";
  PromoType2["ACTION"] = "action";
  PromoType2["ALL"] = "all";
  return PromoType2;
})(PromoType || {});
var STATUS_PROMO = /* @__PURE__ */ ((STATUS_PROMO2) => {
  STATUS_PROMO2["ARCHIVE"] = "archive";
  STATUS_PROMO2["FUTURE"] = "future";
  STATUS_PROMO2["ACTIVE"] = "active";
  return STATUS_PROMO2;
})(STATUS_PROMO || {});
var TournamentStrategy = /* @__PURE__ */ ((TournamentStrategy2) => {
  TournamentStrategy2["SPIN"] = "spin";
  TournamentStrategy2["WIN"] = "win";
  TournamentStrategy2["RATE"] = "rate";
  TournamentStrategy2["POINTS"] = "points";
  TournamentStrategy2["BET"] = "bet";
  return TournamentStrategy2;
})(TournamentStrategy || {});
const keyForPoints = {
  [
    "spin"
    /* SPIN */
  ]: "games_taken",
  [
    "win"
    /* WIN */
  ]: "wins",
  [
    "rate"
    /* RATE */
  ]: "rate",
  [
    "points"
    /* POINTS */
  ]: "points",
  [
    "bet"
    /* BET */
  ]: "bets"
};
const tournaments = {};
export {
  PromoType,
  STATUS_PROMO,
  TournamentStrategy,
  tournaments as default,
  keyForPoints
};
//# sourceMappingURL=tournaments.js.map
