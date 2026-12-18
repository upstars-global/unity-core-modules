export type TemplateType = object | string | undefined;
export interface IParams {
    template: TemplateType;
    replaceString: string;
    replaceValue: string;
}
export default function replaceStringHelper({ template, replaceString, replaceValue }: IParams): TemplateType;
export declare function replaceCurrentYearPlaceholder<T>(template: TemplateType): T;
