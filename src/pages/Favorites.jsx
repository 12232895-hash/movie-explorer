import { Link } from 'react-router-dom';

const Favorites = ({ favorites, toggleFavorite }) => {
  if (!favorites || favorites.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '60px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '10px' }}>No Favorite Movies Yet</h2>
        <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '20px' }}>
          Go back to Home and click the heart icon (♥) on any movie to save it here.
        </p>
        <Link to="/" className="btn" style={{ display: 'inline-block', width: 'auto', padding: '10px 24px' }}>
          Explore Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>
        My Favorites <span style={{ color: '#e50914', fontSize: '20px' }}>({favorites.length})</span>
      </h1>

      <div className="grid">
        {favorites.map((movie) => (
          <div key={movie.id} className="card">
            <div style={{ position: 'relative' }}>
              <img src={movie.poster} alt={movie.title} />
              
              <button 
                onClick={() => toggleFavorite(movie)}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  color: '#e50914',
                  fontSize: '18px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ♥
              </button>

              <div className="card-body">
                <div className="card-title">{movie.title}</div>
                <div className="card-text">{movie.overview}</div>
              </div>
            </div>

            <div style={{ padding: '12px', paddingTop: 0 }}>
              <Link to={`/movie/${movie.id}`} className="btn">
                PLAY NOW
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;