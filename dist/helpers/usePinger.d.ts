export declare class UsePing {
    timer: number;
    timerID: ReturnType<typeof setTimeout> | null;
    funcToCall: () => void;
    constructor(funcToCall: any, timer?: number);
    runPing(): Promise<ReturnType<typeof setTimeout>>;
    clearPing(): void;
}
