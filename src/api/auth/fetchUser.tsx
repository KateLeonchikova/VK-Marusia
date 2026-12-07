import { User } from "../../models";
import { BASE_URL } from "../config";
import i18n from "../../i18n";

export class UnauthorizedError extends Error {
  constructor() {
    super(i18n.t("api.profileFailed", { status: 401 }));
    this.name = "UnauthorizedError";
  }
}

export const fetchUser = async (): Promise<User> => {
  try {
    const response = await fetch(`${BASE_URL}/profile`, {
      credentials: "include",
    });

    if (response.status === 401) {
      throw new UnauthorizedError();
    }

    if (!response.ok) {
      throw new Error(i18n.t("api.profileFailed", { status: response.status }));
    }

    const data = await response.json();

    return data;
  } catch (error) {
    throw error;
  }
};
