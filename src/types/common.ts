import type { languages } from "@/constants/languages";
import type { sortOptions } from "@/constants/sort";

export interface LocalizationText {
    ru: string;
    fr: string;
    en: string;
    nl: string;
    th: string;
    pt_br: string;
    zh_cn: string;
    ko: string;
    de: string;
    tr: string;
    it: string;
    zh_sg: string;
    uk: string;
    es: string;
    cs: string;
    es_mx: string;
    ja: string;
    pl: string;
    zh_tw: string;
}

export interface MediaPathResponse {
    status: string;
    data: string;
}

export type Language = keyof typeof languages

export type Sort = keyof typeof sortOptions