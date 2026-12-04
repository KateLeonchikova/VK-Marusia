import styles from "./NotFoundPage.module.scss";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <section className={styles.notFound}>
      <div className={`container ${styles.notFound__container}`}>
        <h2 className={styles.notFound__title}>Страница не найдена</h2>
        <Button text="На главную" onClick={() => navigate("/")} />
      </div>
    </section>
  );
};

export default NotFoundPage;
