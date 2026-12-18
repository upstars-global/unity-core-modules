interface ILoggerConfig {
    isServer: boolean;
    context: Record<string, unknown>;
}
interface ILogger {
    info(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    error(...args: unknown[]): void;
    init(config: ILoggerConfig, callback: unknown): void;
}
export declare const log: ILogger;
export {};
