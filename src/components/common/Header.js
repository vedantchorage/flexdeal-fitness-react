import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaDumbbell, FaBars, FaWhatsapp, FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';
import { searchProducts } from '../../services/productService';
import '../../styles/header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (query.trim().length > 0) {
      const results = await searchProducts(query);
      setSearchResults(results);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
    setShowResults(false);
    setSearchQuery('');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header id="main-header">
      <div className="container header-container">
        <div className="logo">
          <Link to="/">
            <FaDumbbell /> <span>VEDANT FITNESS</span>
          </Link>
        </div>
        <nav>
          <ul id="main-nav" className={isMenuOpen ? 'active' : ''}>
            <li>
              <NavLink to="/" onClick={() => setIsMenuOpen(false)}>HomeFitness</NavLink>
              <ul className="dropdown-menu mega-menu">
                <li>
                  <h4>Home Fitness Categories</h4>
                  <ul>
                    <li><Link to="/home-treadmills"><FaDumbbell /> Treadmills</Link></li>
                    <li><Link to="/home-ellipticals"><FaDumbbell /> Ellipticals</Link></li>
                    <li><Link to="/home-exercise-bikes"><FaDumbbell /> Exercise Bikes</Link></li>
                    <li><Link to="/strength"><FaDumbbell /> Strength and Benches</Link></li>
                  </ul>
                </li>
                <li className="dropdown-image-box">
                  <img src="https://files.idyllic.app/files/static/3084905" alt="Home Fitness Equipment" />
                  <div className="dropdown-image-content">
                    <h4>Home Gym Solutions</h4>
                    <Link to="/" className="btn">View All</Link>
                  </div>
                </li>
              </ul>
            </li>
            <li>
              <NavLink to="/gym-fitness">GymFitness</NavLink>
              <ul className="dropdown-menu mega-menu">
                <li>
                  <h4>Commercial Equipment</h4>
                  <ul>
                    <li><Link to="/gym-treadmills"><FaDumbbell /> Treadmills</Link></li>
                    <li><Link to="/gym-ellipticals"><FaDumbbell /> Ellipticals</Link></li>
                    <li><Link to="/gym-exercise-bikes"><FaDumbbell /> Exercise Bikes</Link></li>
                    <li><Link to="/rowers"><FaDumbbell /> Rowers</Link></li>
                    <li><Link to="/stair-climbers"><FaDumbbell /> Stair Climbers</Link></li>
                    <li><Link to="/pin-loaded"><FaDumbbell /> Pin Loaded</Link></li>
                    <li><Link to="/plate-loaded"><FaDumbbell /> Plate Loaded</Link></li>
                    <li><Link to="/benches"><FaDumbbell /> Benches and Rack</Link></li>
                  </ul>
                </li>
                <li className="dropdown-image-box">
                  <img src="https://img.freepik.com/free-photo/gym-with-indoor-cycling-equipment_23-2149270210.jpg" alt="Commercial Gym Equipment" />
                  <div className="dropdown-image-content">
                    <h4>Professional Grade</h4>
                    <Link to="/gym-fitness" className="btn">View All</Link>
                  </div>
                </li>
              </ul>
            </li>
            <li><NavLink to="/brands">Brands</NavLink></li>
            <li><NavLink to="/accessories">Accessories</NavLink></li>
            <li><NavLink to="/wellness">Wellness</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <div className="navbar-search" ref={searchRef}>
              <input
                type="text"
                id="navSearchInput"
                placeholder="Search Products..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
              {showResults && (
                <ul id="navSearchResults" style={{ display: 'block' }}>
                  {searchResults.length > 0 ? (
                    searchResults.map((product) => (
                      <li key={product.id} onClick={() => handleProductClick(product.id)}>
                        <img src={product.image} alt={product.name} />
                        <span>{product.name}</span>
                      </li>
                    ))
                  ) : (
                    <li>No products found</li>
                  )}
                </ul>
              )}
            </div>
          </ul>
        </nav>
        <div className="nav-actions">
          <div className="mobile-menu" onClick={toggleMenu}>
            <FaBars />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;