import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav>
      <Link to="/"><h2>🏠 RealEstate</h2></Link>

      <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </button>

      <ul className={isOpen ? 'open' : ''}>
        <li><NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink></li>
        <li><NavLink to="/properties" onClick={() => setIsOpen(false)}>Properties</NavLink></li>
        <li><NavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;