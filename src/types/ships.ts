import type { LocalizationText } from "./common";

export interface ShipsResponse {
  status: string;
  data: Record<string, Ship>;
}

export interface Ship {
  level: number;
  name: string;
  icons: ShipIcons;
  tags: string[];
  localization: ShipLocalization;
  nation: string;
}

export interface ShipIcons {
    local_contour: string;
    contour_alive: string;
    medium: string;
    default: string;
    local_small: string;
    contour_dead: string;
    large: string;
    local_contour_dead: string;
    local_contour_alive: string;
    small: string;
    contour: string;
}

export interface ShipLocalization {
    shortmark: LocalizationText;
    description: LocalizationText;
    mark: LocalizationText;
}
