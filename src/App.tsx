import React, { lazy, Suspense, useEffect } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AuthModalProvider } from "./components/Modal/AuthModal/AuthModalContext";
import { AuthModal } from "./components/Modal/AuthModal/AuthModal";
import { Loader } from "./components/Loader/Loader";
import FetchGenresPage from "./pages/GenresPage/FetchGenresPage";
import "./styles/main.scss";

const LazyMainPage = lazy(() => import("./pages/MainPage/MainPage"));
const LazyAboutMoviePage = lazy(
  () => import("./pages/AboutMoviePage/FetchAboutMoviePage")
);
const LazyMoviesByGenrePage = lazy(
  () => import("./pages/MoviesByGenre/FetchMoviesByGenrePage")
);
const LazyAccountPage = lazy(
  () => import("./pages/AccountPage/FetchAccountPage")
);
const LazyNotFoundPage = lazy(
  () => import("./pages/NotFoundPage/NotFoundPage")
);

const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthModalProvider>
        <AuthModal />
        <Header />
        <main>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<LazyMainPage />} />
              <Route path="/movie/genres" element={<FetchGenresPage />} />
              <Route path="/movie/:movieId" element={<LazyAboutMoviePage />} />
              <Route path="/movie" element={<LazyMoviesByGenrePage />} />
              <Route path="/account" element={<LazyAccountPage />} />
              <Route path="*" element={<LazyNotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
      </AuthModalProvider>
      <Footer />
    </BrowserRouter>
  );
};

export default React.memo(App);
