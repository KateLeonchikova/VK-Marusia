import styles from "./MovieInfo.module.scss";
import { Link } from "react-router-dom";
import { SingleMovie } from "../../models";
import { useTranslation } from "react-i18next";
import { formatTime } from "../../utils/formatTime";
import { translateGenre } from "../../utils/translateGenre";

const style: { [key: string]: string } = styles;

interface MovieInfoInterface {
  movie: SingleMovie;
  size?: "small" | "big";
  linkGenres?: boolean;
}

export const MovieInfo = ({
  movie,
  size = "big",
  linkGenres = false,
}: MovieInfoInterface) => {
  const { t } = useTranslation();
  let rating = "";

  if (movie.tmdbRating <= 10 && movie.tmdbRating >= 8) {
    rating = "excellent";
  } else if (movie.tmdbRating < 8 && movie.tmdbRating >= 6) {
    rating = "good";
  } else if (movie.tmdbRating < 6 && movie.tmdbRating >= 4) {
    rating = "poor";
  } else rating = "bullshit";

  return (
    <div
      className={`${styles.movie__info} ${
        size === "small" ? styles.movie__info_small : ""
      }`}
    >
      <span
        className={`${styles.movie__rating} ${style[`movie__rating_${rating}`]}`}
      >
        {movie.tmdbRating}
      </span>
      <span className={styles.movie__release}>{movie.releaseYear}</span>
      <span className={styles.movie__genres}>
        {movie.genres.map((genre, index) => (
          <span key={genre}>
            {index > 0 && " / "}
            {linkGenres ? (
              <Link to={`/movie?genre=${genre}`}>
                {translateGenre(genre, t)}
              </Link>
            ) : (
              translateGenre(genre, t)
            )}
          </span>
        ))}
      </span>
      <span
        className={styles.movie__runtime}
        dangerouslySetInnerHTML={{ __html: formatTime(movie.runtime) }}
      ></span>
    </div>
  );
};
