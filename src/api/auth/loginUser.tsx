import { BASE_URL, defaultConfig } from "../config";
import i18n from "../../i18n";

export const loginUser = async (
  email: string,
  password: string
): Promise<void> => {
  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        ...defaultConfig.headers,
      },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorDetails = await response.json().catch(() => null);
      let errorMessage = i18n.t("auth.loginFailed");

      switch (response.status) {
        case 400:
          errorMessage = errorDetails?.message || i18n.t("auth.badCredentials");
          break;
        case 500:
          errorMessage = i18n.t("common.serverError");
          break;
        default:
          errorMessage = i18n.t("common.unknownSupport");
      }

      throw new Error(errorMessage);
    }
  } catch (error: any) {
    console.error("Ошибка авторизации:", error.message);
    throw new Error(error.message || i18n.t("api.loginUnknown"));
  }
};
