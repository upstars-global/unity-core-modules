class UsePing {
  timer;
  timerID = null;
  funcToCall;
  // @ts-expect-error Parameter 'funcToCall' implicitly has an 'any' type.
  constructor(funcToCall, timer = 1e4) {
    this.timer = timer;
    this.funcToCall = funcToCall;
  }
  async runPing() {
    this.clearPing();
    await this.funcToCall();
    this.timerID = setTimeout(async () => {
      this.timerID = await this.runPing();
    }, this.timer);
    return this.timerID;
  }
  clearPing() {
    if (this.timerID) {
      clearTimeout(this.timerID);
    }
  }
}
export {
  UsePing
};
//# sourceMappingURL=usePinger.js.map
