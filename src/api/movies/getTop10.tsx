import { BASE_URL } from "../config";
import { Movies } from "../../models/Movie";
import i18n from "../../i18n";

export const getTop10 = async (): Promise<Movies> => {
  try {
    const response = await fetch(`${BASE_URL}/movie/top10`);

    if (!response.ok) {
      throw new Error(i18n.t("api.loadFailed", { status: response.status }));
    }

    const data = await response.json();

    return data;
  } catch (error) {
    throw error;
  }
};
