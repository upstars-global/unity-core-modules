import { getUnityConfig } from "../core/registry.js";
class IdleTitleClass {
  constructor(titles = [], changeDelay = 1e3, startDelay = 0) {
    this.titles = titles;
    this.changeDelay = changeDelay;
    this.startDelay = startDelay;
  }
  savedTitle = null;
  currentTitleIndex = 0;
  repeatTimer = null;
  get idleTitle() {
    const title = this.titles[this.idleTitleIndex];
    this.idleTitleIndex = this.idleTitleIndex + 1;
    return title;
  }
  set idleTitleIndex(value) {
    this.currentTitleIndex = value;
    if (this.currentTitleIndex > this.titles.length - 1) {
      this.currentTitleIndex = 0;
    }
  }
  get idleTitleIndex() {
    return this.currentTitleIndex;
  }
  saveTitle() {
    this.savedTitle = document.title;
  }
  restoreTitle() {
    document.title = this.savedTitle ?? "";
  }
  setIdleTitle() {
    document.title = this.idleTitle;
  }
  start() {
    this.saveTitle();
    setTimeout(() => {
      this.setIdleTitle();
      this.repeatTimer = setInterval(() => {
        this.setIdleTitle();
      }, this.changeDelay);
    }, this.startDelay);
  }
  stop() {
    if (this.repeatTimer) {
      clearInterval(this.repeatTimer);
    }
    this.restoreTitle();
    this.currentTitleIndex = 0;
  }
}
let titleRepeater = null;
function visibilityChangeHandler() {
  switch (document.visibilityState) {
    case "hidden":
      titleRepeater?.start();
      break;
    case "visible":
    default:
      titleRepeater?.stop();
      break;
  }
}
function init(titles) {
  const { idlePageTitle } = getUnityConfig("app");
  if (idlePageTitle.enabled) {
    titleRepeater ??= new IdleTitleClass([], idlePageTitle.changeDelay, idlePageTitle.idleStartDelay);
    titleRepeater.titles = titles;
    document.addEventListener("visibilitychange", visibilityChangeHandler, false);
  }
}
const IdleTitle = {
  init
};
export {
  IdleTitle
};
//# sourceMappingURL=IdleTitle.js.map
