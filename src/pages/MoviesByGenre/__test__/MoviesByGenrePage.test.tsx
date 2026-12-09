import "@testing-library/jest-dom";
import Api from "../../../api/api";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MoviesByGenrePage } from "../MoviesByGenrePage";
import { BrowserRouter } from "react-router-dom";
import { Movies } from "../../../models";

jest.mock("../../../api/api");

jest.mock("../../../components/CardMovie/CardMovie", () => ({
  CardMovie: ({ data }: { data: { title: string } }) => (
    <div data-testid="card-movie">
      <h3>{data.title}</h3>
    </div>
  ),
}));

interface SimplifiedMovie {
  id: number;
  title: string;
  genres: string[];
  tmdbRating: number;
  releaseYear: number;
}

const mockMovies: SimplifiedMovie[] = [
  {
    id: 1,
    title: "Inception",
    genres: ["Action", "Sci-Fi"],
    tmdbRating: 7,
    releaseYear: 2010,
  },
  {
    id: 2,
    title: "The Dark Knight",
    genres: ["Action", "Crime"],
    tmdbRating: 9,
    releaseYear: 2008,
  },
];

const mockGenre = "Action";

const renderComponent = (initialMovies: Movies, genre: string) => {
  return render(
    <BrowserRouter>
      <MoviesByGenrePage initialMovies={initialMovies} genre={genre} />
    </BrowserRouter>
  );
};

describe("MoviesByGenrePage", () => {
  beforeEach(() => {
    (Api.getMoviesByGenre as jest.Mock).mockResolvedValue(mockMovies);
    renderComponent(mockMovies as Movies, mockGenre);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders movie genre page correctly with initial movies", () => {
    expect(screen.getByText("Боевик")).toBeInTheDocument();

    const movieCards = screen.getAllByTestId("card-movie");
    expect(movieCards).toHaveLength(mockMovies.length);

    expect(screen.getByText("Inception")).toBeInTheDocument();
  });

  it("loads more movies when 'Show More' button is clicked", async () => {
    const showMoreButton = screen.getByText("Показать ещё");
    expect(showMoreButton).toBeInTheDocument();
    fireEvent.click(showMoreButton);
    await waitFor(() =>
      expect(showMoreButton).toHaveTextContent("Загрузка...")
    );
    await waitFor(() => expect(Api.getMoviesByGenre).toHaveBeenCalledTimes(1));
  });

  it("sorts loaded movies by rating", () => {
    fireEvent.click(screen.getByText("По рейтингу"));

    const titles = screen
      .getAllByTestId("card-movie")
      .map((card) => card.textContent);

    expect(titles[0]).toBe("The Dark Knight");
    expect(titles[1]).toBe("Inception");
  });
});
