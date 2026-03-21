const GENRES = ["comedy", "drama", "action", "horror", "sci-fi"] as const;

type Genre = (typeof GENRES)[number];

interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  genre: Genre;
  description?: string;
  director?: string;
}

type SortBy = "year" | "rating" | "title";

type MovieCard = Pick<Movie, "id" | "title" | "year" | "rating">;

type MovieFull = Readonly<Movie>;

const GENRE_EMOJI = {
  comedy: "🤣",
  drama: "🎭",
  action: "💥",
  horror: "💀",
  "sci-fi": "👾",
} satisfies { [G in Genre]: string };

function filterByGenre(movies: Movie[], genre: Genre): Movie[] {
  return movies.filter((movie) => movie.genre === genre);
}

function sortMovies(movies: Movie[], by: SortBy): Movie[] {
  const sortedMovies = [...movies];

  sortedMovies.sort((a, b) => {
    if (by === "title") {
      return a.title.localeCompare(b.title);
    }

    return b[by] - a[by];
  });

  return sortedMovies;
}

function toCard(movie: Movie): MovieCard {
  return {
    id: movie.id,
    title: movie.title,
    year: movie.year,
    rating: movie.rating,
  };
}

//чуть моего улучшения и самодеятельности

type Order = "asc" | "desc";

function sortMovies2(
  movies: Movie[],
  by: SortBy,
  order: Order = "desc",
): Movie[] {
  const sortedMovies = [...movies];

  sortedMovies.sort((a, b) => {
    let result: number;

    if (by === "title") {
      result = a.title.localeCompare(b.title);
    } else {
      result = a[by] - b[by];
    }

    return order === "asc" ? result : -result;
  });

  return sortedMovies;
}

//проверки

type Test = typeof GENRES;

const testMovie: MovieFull = {
  id: 22,
  title: "Whatever",
  year: 2004,
  rating: 2.1,
  genre: "sci-fi",
};

// @ts-expect-error
testMovie.title = "Bruh";

// @ts-expect-error
filterByGenre([], "love-story");

const movies: Movie[] = [
  { id: 1, title: "B", year: 2010, rating: 7, genre: "comedy" },
  { id: 2, title: "A", year: 2020, rating: 9, genre: "action" },
  { id: 3, title: "C", year: 2000, rating: 5, genre: "drama" },
];

const sortedByYear = sortMovies2(movies, "year");

if (sortedByYear[0].year !== 2020) {
  throw new Error("sort by year failed");
}

const sortedByRating = sortMovies2(movies, "rating");

if (sortedByRating[0].rating !== 9) {
  throw new Error("sort by rating failed");
}

const sortedByTitle = sortMovies2(movies, "title");

if (sortedByTitle[0].title !== "C") {
  throw new Error("sort by title failed");
}

export {}