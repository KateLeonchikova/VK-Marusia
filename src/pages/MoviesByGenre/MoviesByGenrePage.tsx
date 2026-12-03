import styles from "./MoviesByGenrePage.module.scss";
import { useState, useEffect, useRef } from "react";
import Api from "../../api/api";
import { Movies } from "../../models";
import { Link } from "react-router-dom";
import { CardMovie } from "../../components/CardMovie/CardMovie";
import { capitalizeFirstLetter } from "../../utils/capitalizeFirstLetter";
import { Button } from "../../components/Button/Button";

const VISIBLE_STEP = 10;

interface MoviesProps {
  initialMovies: Movies;
  genre: string;
}

export const MoviesByGenrePage = ({ initialMovies, genre }: MoviesProps) => {
  const [movies, setMovies] = useState<Movies>(initialMovies);
  const [visibleCount, setVisibleCount] = useState(VISIBLE_STEP);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMoreMovies, setHasMoreMovies] = useState(initialMovies.length > 0);
  const [loadError, setLoadError] = useState(false);
  const [showScrollUpButton, setShowScrollUpButton] = useState(false);
  const pendingScroll = useRef(false);

  const visibleMovies = movies.slice(0, visibleCount);
  const canRevealLocal = visibleCount < movies.length;

  const handleShowMore = async () => {
    if (canRevealLocal) {
      pendingScroll.current = true;
      setLoadError(false);
      setVisibleCount((count) => Math.min(count + VISIBLE_STEP, movies.length));
      return;
    }

    if (isLoading || !hasMoreMovies) return;

    setIsLoading(true);
    setLoadError(false);

    try {
      const nextPage = currentPage + 1;
      const newMovies = await Api.getMoviesByGenre(genre, nextPage);

      if (newMovies.length === 0) {
        setHasMoreMovies(false);
      } else {
        pendingScroll.current = true;
        setMovies((prevMovies) => [...prevMovies, ...newMovies]);
        setVisibleCount((count) => count + VISIBLE_STEP);
        setCurrentPage(nextPage);
      }
    } catch {
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!pendingScroll.current) return;
    pendingScroll.current = false;

    const scrollToUpdatedPosition = () => {
      const footerHeight = 200;
      const documentHeight = document.documentElement.scrollHeight;
      const offset = documentHeight - footerHeight - window.innerHeight;

      window.scrollTo({
        top: offset,
        behavior: "smooth",
      });
    };

    requestAnimationFrame(scrollToUpdatedPosition);
  }, [visibleCount]);

  const handleScrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const checkVerticalScroll = () => {
      const hasVerticalScroll =
        document.documentElement.scrollHeight > window.innerHeight;
      setShowScrollUpButton(hasVerticalScroll);
    };

    checkVerticalScroll();
    window.addEventListener("resize", checkVerticalScroll);
    window.addEventListener("scroll", checkVerticalScroll);

    return () => {
      window.removeEventListener("resize", checkVerticalScroll);
      window.removeEventListener("scroll", checkVerticalScroll);
    };
  }, []);

  return (
    <section className={styles.genre}>
      <div className={`container ${styles.genre__container}`}>
        <Link
          to={`/movie/genres`}
          className={styles.genre__title}
          aria-label="Перейти к странице со списком жанров"
        >
          {capitalizeFirstLetter(`${genre}`)}
        </Link>
        <ul className={styles.genre__list}>
          {visibleMovies.map((movie) => (
            <li key={movie.id}>
              <Link
                to={`/movie/${movie.id}`}
                className="movie__link"
                aria-label={`Перейти к информации о фильме ${movie.title}`}
              >
                {<CardMovie data={movie} />}
              </Link>
            </li>
          ))}
        </ul>

        {(canRevealLocal || hasMoreMovies) && (
          <Button
            text={isLoading ? "Загрузка..." : "Показать ещё"}
            onClick={handleShowMore}
            disabled={isLoading}
            aria-label="Показать еще фильмы этого жанра"
          />
        )}

        {loadError && (
          <p className={styles.genre__error}>Не удалось загрузить фильмы</p>
        )}

        {showScrollUpButton && (
          <div className={styles.genre__btn_up}>
            <Button
              text="Back to Top"
              type="grey"
              onClick={handleScrollUp}
              aria-label="Вернуться на верх страницы"
            />
          </div>
        )}
      </div>
    </section>
  );
};
