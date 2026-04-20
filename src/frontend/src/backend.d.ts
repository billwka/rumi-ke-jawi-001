import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Rule {
    id: bigint;
    jawi: string;
    rumi: string;
}
export interface backendInterface {
    addRule(rumi: string, jawi: string): Promise<Rule>;
    deleteRule(id: bigint): Promise<boolean>;
    listRules(): Promise<Array<Rule>>;
    transliterate(text: string): Promise<string>;
    updateRule(id: bigint, rumi: string, jawi: string): Promise<Rule | null>;
}
