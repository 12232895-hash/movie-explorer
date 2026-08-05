import './App.css';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TVShows from './pages/TVShows';
import Favorites from './pages/Favorites';
import About from './pages/About';
import MovieDetails from './pages/MovieDetails';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === movie.id);
      if (exists) {
        return prev.filter((fav) => fav.id !== movie.id);
      } else {
        return [...prev, movie];
      }
    });
  };

  return (
    <Router>
      <Navbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        selectedGenre={selectedGenre} 
        setSelectedGenre={setSelectedGenre} 
      />
      <div className="main-content">
        <Routes>
          <Route 
            path="/" 
            element={<Home searchTerm={searchTerm} selectedGenre={selectedGenre} favorites={favorites} toggleFavorite={toggleFavorite} />} 
          />
          <Route 
            path="/tv-shows" 
            element={<TVShows searchTerm={searchTerm} selectedGenre={selectedGenre} favorites={favorites} toggleFavorite={toggleFavorite} />} 
          />
          <Route 
            path="/favorites" 
            element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />} 
          />
          <Route path="/about" element={<About />} />
          <Route path="/movie/:id" element={<MovieDetails favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;