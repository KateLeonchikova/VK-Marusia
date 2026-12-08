import styles from "./HeaderSearch.module.scss";
import Api from "../../../api/api";
import { Link } from "react-router-dom";
import { Input } from "../../Input/Input";
import SearchIcon from "../../../assets/icons/search.svg?react";
import SearchBtnIcon from "../../../assets/icons/search-white.svg?react";
import CloseIcon from "../../../assets/icons/close.svg?react";
import { DropdownItem } from "../../DropdownItem/DropdownItem";
import { Movies } from "../../../models";
import React, { useMemo, useState, useEffect, useRef } from "react";
import ReactModal from "react-modal";
import { useTranslation } from "react-i18next";

ReactModal.setAppElement("#root");

interface SearchResultsProps {
  className: string;
  isLoading: boolean;
  movies: Movies;
  onMovieClick: () => void;
}

const SearchResults = ({
  className,
  isLoading,
  movies,
  onMovieClick,
}: SearchResultsProps) => {
  const { t } = useTranslation();

  return (
    <ul className={className}>
      {isLoading && (
        <li className={styles.search__loading}>{t("common.loading")}</li>
      )}
      {!isLoading && movies.length === 0 && (
        <li className={styles["search__no-results"]}>{t("header.searchEmpty")}</li>
      )}
      {!isLoading &&
        movies.map((movie) => (
          <li key={movie.id}>
            <Link
              to={`/movie/${movie.id}`}
              className="search__link"
              aria-label={t("common.goMovie", { title: movie.title })}
              onClick={onMovieClick}
            >
              <DropdownItem data={movie} />
            </Link>
          </li>
        ))}
    </ul>
  );
};

export const HeaderSearch = React.memo(() => {
  const { t } = useTranslation();
  const searchIcon = useMemo(() => <SearchIcon />, []);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchParamRef = useRef("");

  const [searchParam, setSearchParam] = useState("");
  searchParamRef.current = searchParam;
  const [movies, setMovies] = useState<Movies>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParam(event.target.value);
    setIsTyping(true);
  };

  useEffect(() => {
    const query = searchParam.trim();

    if (!query) {
      setIsVisible(false);
      setMovies([]);
      setIsLoading(false);
      setIsTyping(false);
      return;
    }

    setIsVisible(true);

    const controller = new AbortController();
    const debounceTimeout = setTimeout(async () => {
      setIsLoading(true);

      try {
        const result = await Api.getMoviesByTitle(query, controller.signal);
        if (controller.signal.aborted) return;

        setMovies(result.slice(0, 5));
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        setMovies([]);
        console.error("Ошибка при загрузке фильмов:", error);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
          setIsTyping(false);
        }
      }
    }, 500);

    return () => {
      clearTimeout(debounceTimeout);
      controller.abort();
    };
  }, [searchParam]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!searchParamRef.current) return;
      if (dropdownRef.current?.contains(target)) return;
      if (document.querySelector(".ReactModal__Content")?.contains(target)) {
        return;
      }

      setSearchParam("");
      setMovies([]);
      setIsVisible(false);
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsVisible(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const resetSearch = () => {
    setSearchParam("");
    setMovies([]);
    setIsVisible(false);
  };

  const handleMovieClick = () => {
    closeSearch();
  };

  const handleClearSearch = () => {
    resetSearch();
  };

  const [isSearchActive, setIsSearchActive] = useState(false);

  const closeSearch = () => {
    setIsSearchActive(false);
    resetSearch();
  };

  const toggleSearch = () => {
    if (isSearchActive) {
      closeSearch();
      return;
    }

    setIsSearchActive(true);
  };

  return (
    <div className={styles.search} ref={dropdownRef}>
      <button
        className={`${styles.search__icon} nav__link_small`}
        onClick={toggleSearch}
      >
        <SearchBtnIcon />
      </button>

      <Input
        value={searchParam}
        placeholder={t("header.search")}
        theme="dark"
        onChange={handleSearchChange}
        icon={searchIcon}
      />

      {searchParam.length > 0 && (
        <button
          type="button"
          className={styles.search__close}
          onClick={handleClearSearch}
          aria-label={t("header.clearSearch")}
        >
          <CloseIcon />
        </button>
      )}

      {isVisible && !isTyping && (
        <SearchResults
          className={styles.search__dropdown}
          isLoading={isLoading}
          movies={movies}
          onMovieClick={handleMovieClick}
        />
      )}

      <ReactModal
        isOpen={isSearchActive}
        onRequestClose={closeSearch}
        className={styles["modal-search"]}
        overlayClassName="overlay overlay__search"
        shouldCloseOnOverlayClick={true}
        closeTimeoutMS={300}
      >
        <div className={styles["modal-search__content"]}>
          <Input
            value={searchParam}
            placeholder={t("header.search")}
            theme="dark"
            onChange={handleSearchChange}
            icon={searchIcon}
          />

          <button
            type="button"
            className={styles["modal-search__close"]}
            onClick={closeSearch}
            aria-label={t("header.closeSearch")}
          >
            <CloseIcon />
          </button>
          {isVisible && !isTyping && (
            <SearchResults
              className={styles.search__dropdown_new}
              isLoading={isLoading}
              movies={movies}
              onMovieClick={handleMovieClick}
            />
          )}
        </div>
      </ReactModal>
    </div>
  );
});
