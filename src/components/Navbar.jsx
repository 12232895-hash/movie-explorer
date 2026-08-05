import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ searchTerm, setSearchTerm, selectedGenre, setSelectedGenre }) => {
  const genres = ['All', 'Action', 'Drama', 'Comedy', 'Horror', 'Romantic'];

  return (
    <nav className="navbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
        <Link to="/" style={{ color: '#e50914', fontSize: '20px', fontWeight: 'bold', textDecoration: 'none' }}>
          MovieExplorer
        </Link>
        
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/tv-shows">TV Shows</Link>
          </li>
          <li>
            <Link to="/favorites">Favorites</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
        </ul>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Search..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '8px 12px',
            borderRadius: '4px',
            border: '1px solid #333',
            backgroundColor: '#000',
            color: '#fff',
            outline: 'none'
          }}
        />

        <select 
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          style={{
            padding: '8px 12px',
            borderRadius: '4px',
            border: '1px solid #333',
            backgroundColor: '#000',
            color: '#fff',
            outline: 'none',
            cursor: 'pointer'
          }}
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </div>
    </nav>
  );
};

export default Navbar;