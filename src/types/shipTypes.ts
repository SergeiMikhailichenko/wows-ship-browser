import type { LocalizationText } from "./common";

export interface ShipTypesResponse {
  status: string;
  data: Record<string, ShipType>;
}

export interface ShipType {
  icons: ShipTypeIcons;
  sort_order: number;
  localization: ShipTypeLocalization;
}

export interface ShipTypeItem extends ShipType {
  key: string;
}

export interface ShipTypeIcons {
  default: string;
  elite: string;
  premium: string;
  special: string;
  normal: string;
}

export interface ShipTypeLocalization {
  shortmark: LocalizationText | Record<string, never>;
  mark: LocalizationText;
}