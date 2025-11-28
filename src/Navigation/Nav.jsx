import React, { useContext } from 'react';
import './Nav.css';
import { FiHeart, FiMenu } from 'react-icons/fi';
import { AiOutlineShoppingCart, AiOutlineUserAdd } from 'react-icons/ai';
import { FilterContext, } from '../context/FilterContext';
import { useMediaQuery } from 'react-responsive';

const Nav = () => {
  const { query, handleInputChange, sidebarOpen, setSidebarOpen } = useContext(FilterContext);
  const isMobile = useMediaQuery({query: '(max-width: 768px)'});
  return (
    <nav>
    {isMobile && (
      <div className="sidebar-toggle">
        <FiMenu className='open-icon' title='filters' onClick={() =>setSidebarOpen(true)} />
      </div>
    )}
      <div className="nav-container">
        <input
          type="text"
          className='search-input'
          name=""
          id=""
          placeholder="Enter your Search"
          value={query}
          onChange={handleInputChange}
        />
      </div>

      <div className="profile-container">
        <a href="#">
          <FiHeart className='nav-icons' />
        </a>
        <a href="#">
          <AiOutlineShoppingCart className='nav-icons' />
        </a>

        <a href="#">
          <AiOutlineUserAdd className='nav-icons' />
        </a>
      </div>
    </nav>
  );
};

export default Nav;
