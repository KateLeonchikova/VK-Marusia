import { FetchRandomMovie } from "./RandomMovie/FetchRandomMovie";
import { RecentMovies } from "./RecentMovies/RecentMovies";
import { FetchTop10 } from "./Top10Movies/FetchTop10";

const MainPage = () => {
  return (
    <>
      <FetchRandomMovie />
      <RecentMovies />
      <FetchTop10 />
    </>
  );
};

export default MainPage;
