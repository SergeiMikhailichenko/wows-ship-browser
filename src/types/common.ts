import type { languages } from "@/constants/languages";

export type LocalizationText = Partial<Record<Language, string>> & { en: string };

export function localize(text: LocalizationText, language: Language) {
    return text[language] || text.en;
}

export interface MediaPathResponse {
    status: string;
    data: string;
}

export type Language = keyof typeof languages

export type Sort = 'desc' | 'asc';
