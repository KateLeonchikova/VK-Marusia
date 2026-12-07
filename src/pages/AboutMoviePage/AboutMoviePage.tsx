import styles from "./AboutMoviePage.module.scss";
import { SingleMovie } from "../../models";
import { MovieWrapper } from "../../components/MovieWrapper/MovieWrapper";
import { formatNumber } from "../../utils/formatNumber";
import { useTranslation } from "react-i18next";

export interface MovieProps {
  movie: SingleMovie;
}

export const AboutMoviePage = ({ movie }: MovieProps) => {
  const { t } = useTranslation();

  return (
    <div className={`container ${styles.about__container}`}>
      <div className={styles.about__main}>
        <MovieWrapper movie={movie} />
      </div>
      <h2 className={styles.about__title}>{t("common.aboutMovie")}</h2>
      <ul className={styles.about__list}>
        <li className={styles.about__item}>
          <span>{t("about.language")}</span>
          <span>{movie.language}</span>
        </li>
        <li className={styles.about__item}>
          <span>{t("about.budget")}</span>
          <span>
            {movie.budget
              ? `${formatNumber(Number(movie.budget))} $`
              : t("about.noData")}
          </span>
        </li>
        <li className={styles.about__item}>
          <span>{t("about.revenue")}</span>
          <span>
            {movie.revenue
              ? `${formatNumber(Number(movie.revenue))} $`
              : t("about.noData")}
          </span>
        </li>
        <li className={styles.about__item}>
          <span>{t("about.director")}</span>
          <span>{movie.director ? movie.director : t("about.directorMissing")}</span>
        </li>
        <li className={styles.about__item}>
          <span>{t("about.production")}</span>
          <span>
            {movie.production ? movie.production : t("about.productionMissing")}
          </span>
        </li>
        <li className={styles.about__item}>
          <span>{t("about.awards")}</span>
          <span>
            {movie.awardsSummary
              ? movie.awardsSummary
              : t("about.awardsMissing")}
          </span>
        </li>
      </ul>
    </div>
  );
};
