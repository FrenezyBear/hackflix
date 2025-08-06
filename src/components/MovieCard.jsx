export default function MovieCard({ movie }) {
  return (
    <div className="movie-card" style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', textAlign: 'center', width: '200px', height: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <img src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`} alt={movie.title} />
      <h3>{movie.title}</h3>
    </div>
  )
}