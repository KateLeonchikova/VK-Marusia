import { Movies } from "../../models";
import { BASE_URL } from "../config";
import i18n from "../../i18n";

export const getFavorites = async (): Promise<Movies> => {
  try {
    const response = await fetch(`${BASE_URL}/favorites`, {
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(i18n.t("api.favoritesFailed"));
    }

    const data = response.json();

    return data;
  } catch (error) {
    throw error;
  }
};
