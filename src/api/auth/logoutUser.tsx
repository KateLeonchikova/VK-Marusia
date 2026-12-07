import { BASE_URL } from "../config";
import i18n from "../../i18n";

export const logoutUser = async (): Promise<void> => {
  try {
    const response = await fetch(`${BASE_URL}/auth/logout`, {
      credentials: "include",
    });

    if (!response.ok) {
      const errorDetails = await response.json().catch(() => null);

      throw new Error(
        errorDetails?.message ||
          i18n.t("api.sessionFailed", { status: response.status })
      );
    }
  } catch (error: any) {
    console.error("Ошибка при разлогинивании:", error.message);
    throw new Error(error.message || i18n.t("api.logoutUnknown"));
  }
};
