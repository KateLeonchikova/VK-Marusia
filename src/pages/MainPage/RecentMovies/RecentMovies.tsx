import styles from "./RecentMovies.module.scss";
import Api from "../../../api/api";
import { useQueries } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CardMovie } from "../../../components/CardMovie/CardMovie";
import { readRecentMovies } from "../../../utils/recentMovies";

export const RecentMovies = () => {
  const { t } = useTranslation();
  const ids = readRecentMovies();

  const queries = useQueries({
    queries: ids.map((id) => ({
      queryKey: ["movie", String(id)],
      queryFn: () => Api.getMovieById(id),
    })),
  });

  const movies = queries.flatMap((query) => (query.data ? [query.data] : []));

  if (movies.length === 0) return null;

  return (
    <section className={styles.recent}>
      <div className="container">
        <h2 className={styles.recent__title}>{t("recent.title")}</h2>
        <div className={styles.recent__content}>
          <ul className={styles.recent__list}>
            {movies.map((movie) => (
              <li key={movie.id}>
                <Link
                  to={`/movie/${movie.id}`}
                  className="movie__link"
                  aria-label={t("common.goMovie", { title: movie.title })}
                >
                  <CardMovie data={movie} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
