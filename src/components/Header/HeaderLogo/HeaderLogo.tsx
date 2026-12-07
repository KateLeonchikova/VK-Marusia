import styles from "./HeaderLogo.module.scss";
import React from "react";
import { Logo } from "../../Logo/Logo";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const HeaderLogo = React.memo(() => {
  const { t } = useTranslation();

  return (
    <Link
      className={styles.header__logo}
      to={`/`}
      aria-label={t("common.goHome")}
    >
      <Logo />
    </Link>
  );
});
