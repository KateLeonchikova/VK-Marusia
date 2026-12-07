import styles from "./NotFoundPage.module.scss";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import { useTranslation } from "react-i18next";

const NotFoundPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <section className={styles.notFound}>
      <div className={`container ${styles.notFound__container}`}>
        <h2 className={styles.notFound__title}>{t("notFound.title")}</h2>
        <Button text={t("common.toHome")} onClick={() => navigate("/")} />
      </div>
    </section>
  );
};

export default NotFoundPage;
