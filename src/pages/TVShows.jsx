import { Link } from 'react-router-dom';

const TVShows = ({ searchTerm = '', selectedGenre = 'All', favorites = [], toggleFavorite }) => {
  const shows = [
    {
      id: 101,
      title: "Vikings",
      genre: "Action",
      rating: 8.5,
      overview: "Ragnar Lothbrok, a legendary Norse hero, rises to become a commander of Viking tribes and a king.",
      poster: "https://picsum.photos/id/1069/500/750"
    },
    {
      id: 102,
      title: "Stranger Things",
      genre: "Horror",
      rating: 8.7,
      overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments and supernatural forces.",
      poster: "https://picsum.photos/id/1025/500/750"
    },
    {
      id: 103,
      title: "Breaking Bad",
      genre: "Drama",
      rating: 9.5,
      overview: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing methamphetamine.",
      poster: "https://picsum.photos/id/1062/500/750"
    },
    {
      id: 104,
      title: "The Office",
      genre: "Comedy",
      rating: 9.0,
      overview: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes and misbehavior.",
      poster: "https://picsum.photos/id/1012/500/750"
    },
    {
      id: 105,
      title: "Friends",
      genre: "Comedy",
      rating: 8.9,
      overview: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.",
      poster: "https://picsum.photos/id/1060/500/750"
    }
  ];

  const filteredShows = shows.filter((show) => {
    const matchesSearch = show.title.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesGenre = selectedGenre === 'All' || show.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>TV Shows & Series</h1>
      <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '20px' }}>Explore top rated TV series.</p>

      <div className="grid">
        {filteredShows.map((show) => {
          const isFav = favorites ? favorites.some((fav) => fav.id === show.id) : false;

          return (
            <div key={show.id} className="card">
              <div style={{ position: 'relative' }}>
                <img 
                  src={show.poster} 
                  alt={show.title} 
                  style={{ width: '100%', height: '360px', objectFit: 'cover' }} 
                />
                
                {toggleFavorite && (
                  <button 
                    onClick={() => toggleFavorite(show)}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: 'none',
                      borderRadius: '50%',
                      width: '36px',
                      height: '36px',
                      color: isFav ? '#e50914' : '#ffffff',
                      fontSize: '18px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 10
                    }}
                  >
                    {isFav ? '♥' : '♡'}
                  </button>
                )}

                <div className="card-body">
                  <div className="card-title">{show.title}</div>
                  <div className="card-text">{show.overview}</div>
                </div>
              </div>

              <div style={{ padding: '12px', paddingTop: 0 }}>
                <Link to={`/movie/${show.id}`} className="btn">
                  WATCH NOW
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TVShows;