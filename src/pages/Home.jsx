import { Link } from 'react-router-dom';

function Home() {
  const dummyMovies = [
    { id: 1, title: 'Inception' },
    { id: 2, title: 'Interstellar' }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Home Page - Movie Explorer</h1>
      <ul>
        {dummyMovies.map(movie => (
          <li key={movie.id}>
            <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;