import type { TFunction } from "i18next";
import { capitalizeFirstLetter } from "./capitalizeFirstLetter";

export function translateGenre(genre: string, t: TFunction): string {
  const key = `genres.names.${genre.toLowerCase()}`;
  const translated = t(key);

  if (translated === key) return capitalizeFirstLetter(genre);

  return String(translated);
}
