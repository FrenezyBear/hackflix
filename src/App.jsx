import React, { useState } from 'react';
import MovieList from './components/MovieList';
import StarFilter from './components/StarFilter';
import moviesData from './data/movies.json';

function App() {
  const [rating, setRating] = useState(0);

  const handleRatingChange = (rate) => {
    setRating(rate);
  };

  const filteredMovies =
    rating === 0
      ? moviesData
      : moviesData.filter((movie) => movie.vote_average >= rating * 2);

  return (
    <div className="App" style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ textAlign: 'center' }}>¡Tus películas favoritas!</h1>
      <p style={{ textAlign: 'center' }}>Filtra por puntuación mínima:</p>
      <StarFilter onChange={handleRatingChange} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
