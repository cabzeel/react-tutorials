import React, { useContext } from 'react';
import './Nav.css';
import { FiHeart } from 'react-icons/fi';
import { AiOutlineShoppingCart, AiOutlineUserAdd } from 'react-icons/ai';
import { FilterContext } from '../context/FilterContext';

const Nav = () => {
  const { query, handleInputChange } = useContext(FilterContext)
  return (
    <nav>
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
