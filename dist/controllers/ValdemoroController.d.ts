interface IValdemoroConfig {
    enabled?: boolean;
    src: string;
}
declare function init(config: IValdemoroConfig): void;
export declare const ValdemoroController: {
    init: typeof init;
};
export {};
