import { Movies } from "../../models";
import { BASE_URL } from "../config";
import i18n from "../../i18n";

export const getMoviesByTitle = async (
  title: string,
  signal?: AbortSignal
): Promise<Movies> => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie?title=${encodeURIComponent(title)}`,
      { signal }
    );

    if (!response.ok) {
      throw new Error(i18n.t("api.loadFailed", { status: response.status }));
    }

    const data = await response.json();

    return data;
  } catch (error) {
    throw error;
  }
};
