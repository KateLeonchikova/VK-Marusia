import styles from "./Header.module.scss";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuthModal } from "../Modal/AuthModal/AuthModalContext";
import { capitalizeFirstLetter } from "../../utils/capitalizeFirstLetter";
import { HeaderLogo } from "./HeaderLogo/HeaderLogo";
import { HeaderNav } from "./HeaderNav/HeaderNav";
import { HeaderSearch } from "./HeaderSearch/HeaderSearch";
import UserLogo from "../../assets/icons/setting.svg?react";
import { useTranslation } from "react-i18next";

const Header = () => {
  const { t, i18n } = useTranslation();
  const { userName, showModal } = useAuthModal();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.header__container}`}>
        <HeaderLogo />
        <HeaderNav isActive={isActive} />
        <HeaderSearch />

        <div className={styles.header__lang}>
          <button
            className={`${styles.header__lang_btn} ${
              i18n.language === "ru" ? styles.header__lang_btn_active : ""
            }`}
            onClick={() => i18n.changeLanguage("ru")}
          >
            RU
          </button>
          <button
            className={`${styles.header__lang_btn} ${
              i18n.language === "en" ? styles.header__lang_btn_active : ""
            }`}
            onClick={() => i18n.changeLanguage("en")}
          >
            EN
          </button>
        </div>

        {userName ? (
          <>
            <Link
              to={"/account"}
              className={`${styles.header__btn} nav__link ${
                isActive("/account") ? "active" : ""
              }`}
              aria-label={t("header.account")}
            >
              {capitalizeFirstLetter(userName)}
            </Link>
            <Link
              to={"/account"}
              className={`${styles.header__btn} nav__link_small ${
                isActive("/account") ? "active" : ""
              }`}
              aria-label={t("header.account")}
            >
              <UserLogo />
            </Link>
          </>
        ) : (
          <>
            <button
              className={`${styles.header__btn} nav__link`}
              onClick={showModal}
              aria-label={t("header.openAuth")}
            >
              {t("common.login")}
            </button>
            <button
              className={`${styles.header__btn} nav__link_small`}
              onClick={showModal}
              aria-label={t("header.openAuth")}
            >
              <UserLogo />
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default React.memo(Header);
