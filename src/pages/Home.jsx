import { Link } from 'react-router-dom';

const Home = ({ searchTerm = '', selectedGenre = 'All', favorites = [], toggleFavorite }) => {
  const movies = [
    {
      id: 1,
      title: "Spider-Man: No Way Home",
      genre: "Action",
      rating: 8.2,
      overview: "With Spider-Man's identity revealed, Peter asks Doctor Strange for help, leading to a multiverse collapse.",
      poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"
    },
    {
      id: 2,
      title: "Joker",
      genre: "Drama",
      rating: 8.4,
      overview: "A mentally troubled stand-up comedian embarks on a downward spiral that leads to the birth of an iconic villain.",
      poster: "https://picsum.photos/id/1025/500/750"
    },
    {
      id: 3,
      title: "Vikings",
      genre: "Action",
      rating: 8.5,
      overview: "Ragnar Lothbrok, a legendary Norse hero, rises to become a commander of Viking tribes and a king.",
      poster: "https://picsum.photos/id/1069/500/750" /* تم أخذ نفس رابط الصورة الناجحة من الـ TV Shows */
    },
    {
      id: 4,
      title: "The Hangover",
      genre: "Comedy",
      rating: 7.7,
      overview: "Three buddies wake up from a bachelor party in Las Vegas with no memory of the previous night.",
      poster: "https://picsum.photos/id/1012/500/750"
    },
    {
      id: 5,
      title: "The Conjuring",
      genre: "Horror",
      rating: 7.5,
      overview: "Paranormal investigators work to help a family terrorized by a dark presence in their farmhouse.",
      poster: "https://picsum.photos/id/1033/500/750" /* تم تغييرها برابط مضمون */
    },
    {
      id: 6,
      title: "La La Land",
      genre: "Romantic",
      rating: 8.0,
      overview: "While navigating their careers in Los Angeles, a pianist and an actress fall in love.",
      poster: "https://picsum.photos/id/1060/500/750"
    },
    {
      id: 7,
      title: "Interstellar",
      genre: "Action",
      rating: 8.7,
      overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
      id: 8,
      title: "The Dark Knight",
      genre: "Action",
      rating: 9.0,
      overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept his test.",
      poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
      id: 9,
      title: "Inception",
      genre: "Action",
      rating: 8.8,
      overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
      poster: "https://picsum.photos/id/1031/500/750"
    },
    {
      id: 10,
      title: "Superbad",
      genre: "Comedy",
      rating: 7.6,
      overview: "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to host a party goes awry.",
      poster: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg"
    },
    {
      id: 11,
      title: "A Quiet Place",
      genre: "Horror",
      rating: 7.5,
      overview: "A family must live in silence while hiding from creatures that hunt by sound.",
      poster: "https://picsum.photos/id/1043/500/750"
    },
    {
      id: 12,
      title: "The Notebook",
      genre: "Romantic",
      rating: 7.8,
      overview: "A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom.",
      poster: "https://picsum.photos/id/1029/500/750"
    },
    {
      id: 13,
      title: "Forrest Gump",
      genre: "Drama",
      rating: 8.8,
      overview: "The history of the United States from the 1950s to the '70s unfolds through the perspective of an Alabama man.",
      poster: "https://picsum.photos/id/1059/500/750"
    },
    {
      id: 14,
      title: "Get Out",
      genre: "Horror",
      rating: 7.7,
      overview: "A young African-American visits his White girlfriend's parents for the weekend, where his simmering uneasiness turns into a nightmare.",
      poster: "https://picsum.photos/id/1074/500/750"
    },
    {
      id: 15,
      title: "Titanic",
      genre: "Romantic",
      rating: 7.9,
      overview: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious R.M.S. Titanic.",
      poster: "https://picsum.photos/id/1039/500/750"
    }
  ];

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">
      <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Unlimited Movies & Shows</h1>
      <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '20px' }}>Watch anywhere. Cancel anytime.</p>

      <div className="grid">
        {filteredMovies.map((movie) => {
          const isFav = favorites ? favorites.some((fav) => fav.id === movie.id) : false;

          return (
            <div key={movie.id} className="card">
              <div style={{ position: 'relative' }}>
                <img 
                  src={movie.poster} 
                  alt={movie.title} 
                  style={{ width: '100%', height: '360px', objectFit: 'cover' }} 
                />
                
                {toggleFavorite && (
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
          );
        })}
      </div>
    </div>
  );
};

export default Home;