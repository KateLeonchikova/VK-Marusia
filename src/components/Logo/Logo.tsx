import styles from "./Logo.module.scss";
import React from "react";
import { useTranslation } from "react-i18next";
import LogoIcon from "../../assets/icons/logo.svg?react";
import MarusiaIcon from "../../assets/icons/marusia.svg?react";

type TProps = {
  textFillClass?: string;
};

export const Logo = React.memo(({ textFillClass }: TProps) => {
  const { t, i18n } = useTranslation();
  const isEnglish = i18n.language === "en";

  return (
    <div
      className={`${styles.logo} ${textFillClass ? "" : styles.logo__small}`}
    >
      <LogoIcon className={styles.logo__icon} />
      {isEnglish ? (
        <span
          className={`${styles.logo__word} ${
            textFillClass ? styles.logo__word_black : ""
          }`}
        >
          {t("common.brand")}
        </span>
      ) : (
        <MarusiaIcon
          className={`${styles.logo__text} ${
            textFillClass ? styles.logo__text_black : ""
          }`}
        />
      )}
    </div>
  );
});
