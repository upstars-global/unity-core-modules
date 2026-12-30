import { log } from "./Logger.js";
class TabType {
  constructor(name = "", title = "") {
    this.name = name;
    this.title = title || this.name;
  }
  title;
}
class TabsType {
  constructor(name, list, active) {
    this.name = name;
    this.list = list;
    if (!list || !Array.isArray(list)) {
      log.error("TABS_CREATE", new Error("List of tabs has be array"));
    }
    if (active && !(active instanceof TabType)) {
      log.error("TABS_CREATE", new Error("Active tab has be instance of Tab class"));
    }
    if (active) {
      this._active = active;
    } else {
      [this._active] = this.list;
    }
  }
  _active;
  get active() {
    return this._active;
  }
  set active(tab) {
    this._active = tab;
  }
}
export {
  TabType,
  TabsType
};
//# sourceMappingURL=TabType.js.map
