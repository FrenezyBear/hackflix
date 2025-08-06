import { useEffect, useState } from 'react'
import MovieCard from './MovieCard'

export default function MovieList({ movies }) {
  const [page, setPage] = useState(1)
  const moviesPerPage = 10
  const totalPages = Math.ceil(movies.length / moviesPerPage)

  // 🔧 Este useEffect resetea la paginación cada vez que se actualiza el listado
  useEffect(() => {
    setPage(1)
  }, [movies])

  const startIndex = (page - 1) * moviesPerPage
  const endIndex = startIndex + moviesPerPage
  const currentMovies = movies.slice(startIndex, endIndex)

  const goToNextPage = () => {
    if (page < totalPages) setPage(page + 1)
  }

  const goToPreviousPage = () => {
    if (page > 1) setPage(page - 1)
  }

  if (movies.length === 0) {
    return <p style={{ textAlign: 'center' }}>Lo sentimos, no se encontraron películas con el rating solicitado.</p>
  }

  return (
    <div>
      <div className="movie-list">
        {currentMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <div className="pagination" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
        <button onClick={goToPreviousPage} disabled={page === 1}>⬅ Anterior</button>
        <span>Página {page} de {totalPages}</span>
        <button onClick={goToNextPage} disabled={page === totalPages}>Siguiente ➡</button>
      </div>
    </div>
  )
}
