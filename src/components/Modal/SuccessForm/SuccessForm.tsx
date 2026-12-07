import styles from "./SuccessForm.module.scss";
import { Button } from "../../Button/Button";
import { useTranslation } from "react-i18next";

interface SuccessFormProps {
  onButtonClick: () => void;
}

export const SuccessForm = ({ onButtonClick }: SuccessFormProps) => {
  const { t } = useTranslation();

  return (
    <div className={styles.success__form}>
      <h3 className={styles.success__title}>{t("auth.successTitle")}</h3>
      <p className={styles.success__text}>{t("auth.successText")}</p>
      <Button
        text={t("common.login")}
        onClick={onButtonClick}
        aria-label={t("auth.loginAria")}
      />
    </div>
  );
};
