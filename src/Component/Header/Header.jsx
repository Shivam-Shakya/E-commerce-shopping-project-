import React, { useState, useEffect } from 'react'
import './Header.css';
import logo from '../../assets/pngegg.png';
import { SiFireship } from "react-icons/si";
import { BiSolidOffer } from "react-icons/bi";
import { CiUser } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import Offer from './Offer/Offer';
import { IoSearchOutline } from "react-icons/io5";
import HeaderMenu from './HeaderMenu/HeaderMenu';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import AuthModal from './AuthModal';

const Header = () => {
  const [query, setQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [userData, setUserData] = useState({});
  const navigate = useNavigate();
  const { getTotalItems } = useCart();

  useEffect(() => {
    // Check if user is logged in
    const storedUserData = localStorage.getItem('userAccount');
    if (storedUserData) {
      const parsedData = JSON.parse(storedUserData);
      setUserData(parsedData);
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
      setUserData({});
    }
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = (query || '').trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('userAccount');
    setIsLoggedIn(false);
    setUserData({});
  };

  return (
    <>
      <header className='container-fluid'>
        <Offer />
        <div className='row'>
          <div>
            <div className='header-top'>
              <NavLink to='/trending' className="top-link"><span className='logo-icon'><SiFireship /></span><span>Trending Now</span></NavLink>
              <NavLink to='/offers' className="top-link"><span className='logo-icon'><BiSolidOffer /></span><span>Offers</span></NavLink>
            </div>
          </div>
          <div className='header-middle'>
            <NavLink to='/'>
              <img src={logo} alt='Logo' />
            </NavLink>
          </div>
          <div className='header-bottom'>
            <form className='search-box' onSubmit={handleSearchSubmit} role="search">
              <input type='text' placeholder='Search' value={query} onChange={(e) => setQuery(e.target.value)} />
              <button type="submit" className='searchButton' aria-label='Search'><IoSearchOutline /></button>
            </form>
            <div className='header-links'>
              {isLoggedIn ? (
                <button onClick={handleLogout} className="icon-link" aria-label="Logout">
                  {userData.profileImage ? (
                    <img src={userData.profileImage} alt="Profile" className="profile-image" />
                  ) : (
                    <div className="user-avatar">{userData.username ? userData.username.charAt(0).toUpperCase() : 'U'}</div>
                  )}
                </button>
              ) : (
                <button onClick={() => setShowAuthModal(true)} className="icon-link" aria-label="Account">
                  <CiUser />
                </button>
              )}
              <NavLink to='/cart' className="icon-link" aria-label="Cart"><IoCartOutline /><span>{getTotalItems()}</span></NavLink>
            </div>
          </div>
        </div>
        <HeaderMenu />
      </header>
      <AuthModal show={showAuthModal} onClose={() => setShowAuthModal(false)} onLogin={handleLogin} />
    </>
  )
}

export default Header