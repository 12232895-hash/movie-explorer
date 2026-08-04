import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '1rem', background: '#333', color: '#fff', display: 'flex', gap: '15px' }}>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
      <Link to="/favorites" style={{ color: '#fff', textDecoration: 'none' }}>Favorites</Link>
    </nav>
  );
}

export default Navbar;