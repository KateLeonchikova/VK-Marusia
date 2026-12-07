import { BASE_URL, defaultConfig } from "../config";
import i18n from "../../i18n";

export const addFavorites = async (id: number): Promise<void> => {
  try {
    const response = await fetch(`${BASE_URL}/favorites`, {
      method: "POST",
      headers: {
        ...defaultConfig.headers,
      },
      body: JSON.stringify({ id: id.toString() }),
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(
        i18n.t("api.addFavoriteFailed", { status: response.status })
      );
    }
  } catch (error) {
    throw error;
  }
};
