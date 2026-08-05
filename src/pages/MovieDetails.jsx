import { useParams, Link } from 'react-router-dom';

const MovieDetails = () => {
  const { id } = useParams();

  const movies = [
    {
      id: 1,
      title: "Spider-Man: No Way Home",
      genre: "Action",
      rating: 8.2,
      year: 2021,
      overview: "With Spider-Man's identity revealed, Peter asks Doctor Strange for help, leading to a multiverse collapse.",
      poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      title: "Joker",
      genre: "Drama",
      rating: 8.4,
      year: 2019,
      overview: "A mentally troubled stand-up comedian embarks on a downward spiral that leads to the birth of an iconic villain.",
      poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      title: "Vikings",
      genre: "Action",
      rating: 8.5,
      year: 2013,
      overview: "Ragnar Lothbrok, a legendary Norse hero, rises to become a commander of Viking tribes and a king.",
      poster: "https://images.unsplash.com/photo-1514533450685-4493e01d1fdc?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 4,
      title: "The Hangover",
      genre: "Comedy",
      rating: 7.7,
      year: 2009,
      overview: "Three buddies wake up from a bachelor party in Las Vegas with no memory of the previous night.",
      poster: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 5,
      title: "The Conjuring",
      genre: "Horror",
      rating: 7.5,
      year: 2013,
      overview: "Paranormal investigators work to help a family terrorized by a dark presence in their farmhouse.",
      poster: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 6,
      title: "La La Land",
      genre: "Romantic",
      rating: 8.0,
      year: 2016,
      overview: "While navigating their careers in Los Angeles, a pianist and an actress fall in love.",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80"
    }
  ];

  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '50px' }}>
        <h2>Movie Not Found</h2>
        <Link to="/" className="btn" style={{ display: 'inline-block', width: 'auto', padding: '10px 20px', marginTop: '15px' }}>
          Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: '800px' }}>
      <Link to="/" style={{ color: '#e50914', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px', display: 'inline-block', marginBottom: '20px' }}>
        ← Back to Catalog
      </Link>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', backgroundColor: '#181818', padding: '20px', borderRadius: '8px', border: '1px solid #282828' }}>
        <img src={movie.poster} alt={movie.title} style={{ width: '250px', height: '350px', objectFit: 'cover', borderRadius: '6px' }} />
        
        <div style={{ flex: 1, minWidth: '250px' }}>
          <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>{movie.title}</h1>
          <p style={{ color: '#e50914', fontWeight: 'bold', marginBottom: '15px' }}>
            ★ {movie.rating} | {movie.genre} | {movie.year}
          </p>
          <p style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6' }}>{movie.overview}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;