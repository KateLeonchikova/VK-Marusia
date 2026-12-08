import Api from "../../api/api";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { AboutMoviePage } from "./AboutMoviePage";
import { Loader } from "../../components/Loader/Loader";
import { ErrorMessage } from "../../components/ErrorMessage/ErrorMessage";
import { rememberMovie } from "../../utils/recentMovies";

const FetchAboutMoviePage = () => {
  const { movieId } = useParams<{ movieId: string }>();

  const aboutMovieQuery = useQuery(
    {
      queryFn: () => Api.getMovieById(Number(movieId)),
      queryKey: ["movie", movieId],
    }
  );

  useEffect(() => {
    if (aboutMovieQuery.data) rememberMovie(aboutMovieQuery.data.id);
  }, [aboutMovieQuery.data]);

  switch (aboutMovieQuery.status) {
    case "pending":
      return <Loader />;

    case "success":
      return <AboutMoviePage movie={aboutMovieQuery.data} />;

    case "error":
      return <ErrorMessage onRetry={() => aboutMovieQuery.refetch()} />;
  }
};

export default FetchAboutMoviePage;
