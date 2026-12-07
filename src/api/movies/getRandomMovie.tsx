import { BASE_URL } from "../config";
import { SingleMovie } from "../../models/Movie";
import i18n from "../../i18n";

export const getRandomMovie = async (): Promise<SingleMovie> => {
  try {
    const response = await fetch(`${BASE_URL}/movie/random`);

    if (!response.ok) {
      throw new Error(i18n.t("api.loadFailed", { status: response.status }));
    }

    const data = await response.json();

    return data;
  } catch (error) {
    throw error;
  }
};
