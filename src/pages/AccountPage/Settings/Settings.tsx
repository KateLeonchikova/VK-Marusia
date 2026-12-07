import styles from "./Settings.module.scss";
import Api from "../../../api/api";
import EmailLogo from "../../../assets/icons/email.svg?react";
import { User } from "../../../models";
import { getInitials } from "../../../utils/getInitials";
import { Button } from "../../../components/Button/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthModal } from "../../../components/Modal/AuthModal/AuthModalContext";
import { queryClient } from "../../../api/queryClient";
import { capitalizeFirstLetter } from "../../../utils/capitalizeFirstLetter";
import { useTranslation } from "react-i18next";

interface SettingsProps {
  data: User;
}

export const Settings = ({ data }: SettingsProps) => {
  const { t } = useTranslation();
  const { setUserName } = useAuthModal();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError(false);

    try {
      await Api.logoutUser();
      queryClient.removeQueries({ queryKey: ["user"] });
      setUserName(null);
      navigate("/");
    } catch {
      setLogoutError(true);
      setIsLoggingOut(false);
    }
  };

  return (
    <div className={styles.settings__wrapper}>
      <ul className={styles.settings__list}>
        <li className={styles.settings__item}>
          <span className={styles.settings__icon}>
            {getInitials(data.name, data.surname)}
          </span>
          <div>
            <span className={styles.settings__subtitle}>{t("account.fullName")}</span>
            <p className={styles.settings__data}>{`${capitalizeFirstLetter(
              data.name
            )} ${capitalizeFirstLetter(data.surname)}`}</p>
          </div>
        </li>
        <li className={styles.settings__item}>
          <span className={styles.settings__icon}>
            <EmailLogo />
          </span>
          <div>
            <span className={styles.settings__subtitle}>{t("common.email")}</span>
            <p className={styles.settings__data}>{data.email}</p>
          </div>
        </li>
      </ul>
      <Button
        text={isLoggingOut ? t("account.loggingOut") : t("account.logout")}
        onClick={handleLogout}
        disabled={isLoggingOut}
      />
      {logoutError && (
        <p className={styles.settings__error}>{t("account.logoutFailed")}</p>
      )}
    </div>
  );
};
