import { Genres } from "../../models";
import { BASE_URL } from "../config";
import i18n from "../../i18n";

export const getGenres = async (): Promise<Genres> => {
  try {
    const response = await fetch(`${BASE_URL}/movie/genres`);

    if (!response.ok) {
      throw new Error(i18n.t("api.loadFailed", { status: response.status }));
    }

    const data = await response.json();

    return data;
  } catch (error) {
    throw error;
  }
};
