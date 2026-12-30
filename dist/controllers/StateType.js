import { log } from "./Logger.js";
class StateType {
  constructor(name, component) {
    this.name = name;
    this.component = component;
  }
}
class StatesType {
  _list = [];
  _namespace;
  _active = null;
  constructor(namespace, states, active = null) {
    this._namespace = namespace;
    this.list = states;
    this.active = active || this.list[0];
  }
  get name() {
    return this._namespace;
  }
  get list() {
    return this._list;
  }
  set list(states) {
    if (!states || !Array.isArray(states)) {
      log.error("STATES_CREATE", new Error("List of states has be array"));
    }
    if (states.length === 0) {
      log.error("STATES_CREATE", new Error("List of states cannot be empty"));
    }
    this._list = states;
  }
  get active() {
    return this._active;
  }
  set active(state) {
    if (state && !(state instanceof StateType)) {
      log.error("STATES_ACTIVE_CHANGE", new Error("Active state has be instance of State class"));
    }
    this._active = state;
  }
}
export {
  StateType,
  StatesType
};
//# sourceMappingURL=StateType.js.map
