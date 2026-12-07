import styles from "./HeaderNav.module.scss";
import React from "react";
import GenresIcon from "../../../assets/icons/genres.svg?react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const HeaderNav = React.memo(
  ({ isActive }: { isActive: (path: string) => boolean }) => {
    const { t } = useTranslation();

    return (
      <nav className={styles.header__nav}>
        <Link
          className={`nav__link ${isActive("/") ? "active" : ""}`}
          to={`/`}
          aria-label={t("common.goHome")}
        >
          {t("common.home")}
        </Link>
        <Link
          className={`nav__link ${isActive("/movie/genres") ? "active" : ""}`}
          to={`/movie/genres`}
          aria-label={t("common.goGenres")}
        >
          {t("common.genres")}
        </Link>
        <Link
          className={`nav__link_small ${
            isActive("/movie/genres") ? "active" : ""
          }`}
          to={`/movie/genres`}
          aria-label={t("common.goGenres")}
        >
          <GenresIcon />
        </Link>
      </nav>
    );
  }
);
