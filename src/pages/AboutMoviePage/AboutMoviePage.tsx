import styles from "./AboutMoviePage.module.scss";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Api from "../../api/api";
import { SingleMovie } from "../../models";
import { MovieWrapper } from "../../components/MovieWrapper/MovieWrapper";
import { CardMovie } from "../../components/CardMovie/CardMovie";
import { arrayToString } from "../../utils/arrayToString";
import { formatNumber } from "../../utils/formatNumber";
import { translateGenre } from "../../utils/translateGenre";
import { useTranslation } from "react-i18next";

const RELATED_COUNT = 5;

export interface MovieProps {
  movie: SingleMovie;
}

export const AboutMoviePage = ({ movie }: MovieProps) => {
  const { t } = useTranslation();
  const genre = movie.genres[0];

  const relatedQuery = useQuery({
    queryKey: ["moviesByGenre", genre],
    queryFn: () => Api.getMoviesByGenre(genre, 1),
    enabled: !!genre,
  });

  const related = relatedQuery.data
    ?.filter((item) => item.id !== movie.id)
    .slice(0, RELATED_COUNT);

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
          <span>{t("about.originalTitle")}</span>
          <span>
            {movie.originalTitle
              ? movie.originalTitle
              : t("about.originalTitleMissing")}
          </span>
        </li>
        <li className={styles.about__item}>
          <span>{t("about.countries")}</span>
          <span>
            {arrayToString(movie.countriesOfOrigin) ||
              t("about.countriesMissing")}
          </span>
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
          <span>{t("about.cast")}</span>
          <span>{arrayToString(movie.cast) || t("about.castMissing")}</span>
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
      {related && related.length > 0 && (
        <section className={styles.about__related}>
          <h2 className={styles.about__related_title}>
            {t("movie.moreInGenre", { genre: translateGenre(genre, t) })}
          </h2>
          <ul className={styles.about__related_list}>
            {related.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/movie/${item.id}`}
                  className="movie__link"
                  aria-label={t("common.goMovie", { title: item.title })}
                >
                  <CardMovie data={item} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};
