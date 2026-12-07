import styles from "./ErrorMessage.module.scss";
import { Button } from "../Button/Button";
import { useTranslation } from "react-i18next";

interface ErrorMessageProps {
  onRetry: () => void;
}

export const ErrorMessage = ({ onRetry }: ErrorMessageProps) => {
  const { t } = useTranslation();

  return (
    <div className={styles.error__wrapper}>
      <span className={styles.error__text}>
        {t("common.unexpectedError")}
      </span>
      <Button text={t("common.retry")} onClick={onRetry} />
    </div>
  );
};
