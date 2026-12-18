import type { Component } from "vue";
export declare class StateType {
    name: string;
    component: Component;
    constructor(name: string, component: Component);
}
export declare class StatesType {
    private _list;
    private _namespace;
    private _active;
    constructor(namespace: string, states: StateType[], active?: StateType | null);
    get name(): string;
    get list(): StateType[];
    set list(states: StateType[]);
    get active(): StateType | null | unknown;
    set active(state: StateType | null | unknown);
}
