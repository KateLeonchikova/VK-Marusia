import { BASE_URL, defaultConfig } from "../config";
import i18n from "../../i18n";

export const registerUser = async (
  email: string,
  name: string,
  surname: string,
  password: string
): Promise<void> => {
  try {
    const response = await fetch(`${BASE_URL}/user`, {
      method: "POST",
      headers: {
        ...defaultConfig.headers,
      },
      body: JSON.stringify({ email, name, surname, password }),
    });

    if (!response.ok) {
      const errorDetails = await response.json();
      let errorMessage = i18n.t("auth.registerFailed");

      switch (response.status) {
        case 400:
          errorMessage = errorDetails?.message || i18n.t("auth.badForm");
          break;
        case 409:
          errorMessage = i18n.t("auth.userExists");
          break;
        case 500:
          errorMessage = i18n.t("common.serverError");
          break;
        default:
          errorMessage = i18n.t("common.unknownSupport");
      }

      throw new Error(errorMessage);
    }
  } catch (error) {
    throw error;
  }
};
