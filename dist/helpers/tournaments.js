function sanitizeUserTourStatuses(tournamentStatues, newStatuses) {
  return [
    ...tournamentStatues.filter(({ tournament_id }) => {
      return !newStatuses.some(({ tournament_id: newID }) => {
        return newID === tournament_id;
      });
    }),
    ...newStatuses
  ];
}
export {
  sanitizeUserTourStatuses
};
//# sourceMappingURL=tournaments.js.map
