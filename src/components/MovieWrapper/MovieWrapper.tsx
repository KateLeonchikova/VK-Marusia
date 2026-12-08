import styles from "./MovieWrapper.module.scss";
import Api from "../../api/api";
import FavoriteIcon from "../../assets/icons/favorite.svg?react";
import FavoriteFillIcon from "../../assets/icons/favorite-fill.svg?react";
import RefreshIcon from "../../assets/icons/refresh.svg?react";
import { Button } from "../Button/Button";
import { SingleMovie } from "../../models";
import { useNavigate } from "react-router-dom";
import { MovieInfo } from "../MovieInfo/MovieInfo";
import { useAuthModal } from "../Modal/AuthModal/AuthModalContext";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "../../api/queryClient";
import { TrailerModal } from "../TrailerModal/TrailerModal";
import { usePreloadImages } from "../../hooks/usePreloadImages";
import { useTranslation } from "react-i18next";

export interface MovieProps {
  movie: SingleMovie;
  showDetailsButton?: boolean;
  showRefreshButton?: boolean;
  onRefreshClick?: () => void;
}

export const MovieWrapper = ({
  movie,
  showDetailsButton = false,
  showRefreshButton = false,
  onRefreshClick,
}: MovieProps) => {
  const { t } = useTranslation();
  usePreloadImages(movie.backdropUrl);
  const navigate = useNavigate();
  const { userName, showModal } = useAuthModal();
  const [isTrailerModalOpen, setTrailerModalOpen] = useState(false);

  const accountQuery = useQuery(
    {
      queryFn: () => Api.fetchUser(),
      queryKey: ["user"],
      enabled: !!userName,
    }
  );

  const addFavoriteMutation = useMutation(
    {
      mutationFn: () => Api.addFavorites(movie.id),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["user"] });
      },
    }
  );

  const removeFavoriteMutation = useMutation(
    {
      mutationFn: () => Api.deleteFavorites(movie.id),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["user"] });
      },
    }
  );

  const isFavorite = accountQuery.data?.favorites.includes(`${movie.id}`);

  const onFavoriteClick = () => {
    if (!userName) {
      showModal();
      return;
    }

    if (isFavorite) {
      removeFavoriteMutation.mutate();
    } else {
      addFavoriteMutation.mutate();
    }
  };

  const openTrailerModal = () => {
    setTrailerModalOpen(true);
  };

  const closeTrailerModal = () => {
    setTrailerModalOpen(false);
  };

  return (
    <div className={styles.movie__container}>
      <div className={styles.movie__content}>
        <MovieInfo movie={movie} linkGenres />
        <h2 className={styles.movie__title}>{movie.title}</h2>
        <p className={styles.movie__plot}>{movie.plot}</p>
        <div
          className={`${
            showDetailsButton ? styles.movie__nav_grid : styles.movie__nav_flex
          }`}
        >
          <Button
            text={t("movie.trailer")}
            onClick={openTrailerModal}
            aria-label={t("movie.trailerAria")}
          />

          {showDetailsButton && (
            <Button
              text={t("common.aboutMovie")}
              type="grey"
              onClick={() => navigate(`/movie/${movie.id}`)}
              aria-label={t("movie.detailsAria")}
            />
          )}

          <Button
            icon={isFavorite ? <FavoriteFillIcon /> : <FavoriteIcon />}
            type="grey"
            onClick={onFavoriteClick}
            aria-label={t("movie.favoriteAria")}
          />

          {showRefreshButton && onRefreshClick && (
            <Button
              icon={<RefreshIcon />}
              type="grey"
              onClick={onRefreshClick}
              aria-label={t("movie.refreshAria")}
            />
          )}
        </div>
      </div>

      <div className={styles.movie__poster}>
        {movie.backdropUrl ? (
          <img src={movie.backdropUrl} alt={movie.title} />
        ) : (
          <>
            <p className={styles.movie__title}>{movie.title}</p>
            <p className={styles.movie__poster_descr}>
              {t("common.posterUnavailable")}
            </p>
          </>
        )}
      </div>

      <TrailerModal
        isOpen={isTrailerModalOpen}
        movieTitle={movie.title}
        trailerUrl={movie.trailerUrl}
        onClose={closeTrailerModal}
      />
    </div>
  );
};
