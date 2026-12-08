import styles from "./GenresPage.module.scss";
import { Genres } from "../../models";
import { CardGenre } from "../../components/CardGenre/CardGenre";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { translateGenre } from "../../utils/translateGenre";

export interface GenresProps {
  genres: Genres;
}

export const GenresPage = ({ genres }: GenresProps) => {
  const { t } = useTranslation();

  return (
    <section className={styles.genres}>
      <div className={`container ${styles.genres__container}`}>
        <h2 className={styles.genres__title}>{t("genres.title")}</h2>
        <ul className={styles.genres__list}>
          {genres.map((genre) => (
            <li key={genre}>
              <Link
                to={`/movie?genre=${genre}`}
                className="movie__link"
                aria-label={t("common.goGenreMovies", {
                  genre: translateGenre(genre, t),
                })}
              >
                <CardGenre data={genre} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
