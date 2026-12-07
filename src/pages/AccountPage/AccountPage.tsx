import styles from "./AccountPage.module.scss";
import { User } from "../../models";
import { useState, useMemo } from "react";
import { FetchFavorites } from "./Favorites/FetchFavorites";
import { Settings } from "./Settings/Settings";
import UserLogo from "../../assets/icons/setting.svg?react";
import FavoriteLogo from "../../assets/icons/favorite.svg?react";
import { useTranslation } from "react-i18next";

interface AccountPageProps {
  account: User;
}
export const AccountPage = ({ account }: AccountPageProps) => {
  const { t } = useTranslation();
  const favoriteLogo = useMemo(() => <FavoriteLogo />, []);
  const userLogo = useMemo(() => <UserLogo />, []);

  const [activeTab, setActiveTab] = useState<"favorites" | "settings">(
    "favorites"
  );

  const handleTabChange = (tab: "favorites" | "settings") => {
    setActiveTab(tab);
  };

  return (
    <section className={styles.account}>
      <div className={`container ${styles.account__container}`}>
        <h2 className={styles.account__title}>{t("account.title")}</h2>
        <nav>
          <ul className={styles.account__list}>
            <li>
              <button
                className={`tab__link ${
                  activeTab === "favorites" ? "active" : ""
                }`}
                onClick={() => handleTabChange("favorites")}
              >
                <span className={styles.account__icon}>{favoriteLogo}</span>
                <span className={styles.tab__text}>{t("account.favorites")}</span>
                <span className={styles.tab__text_short}>
                  {t("account.favoritesShort")}
                </span>
              </button>
            </li>
            <li>
              <button
                className={`tab__link ${
                  activeTab === "settings" ? "active" : ""
                }`}
                onClick={() => handleTabChange("settings")}
              >
                <span className={styles.account__icon}>{userLogo}</span>
                <span className={styles.tab__text}>{t("account.settings")}</span>
                <span className={styles.tab__text_short}>
                  {t("account.settingsShort")}
                </span>
              </button>
            </li>
          </ul>
        </nav>

        {activeTab === "favorites" ? (
          <FetchFavorites favoriteIds={account.favorites} />
        ) : (
          <Settings data={account} />
        )}
      </div>
    </section>
  );
};
