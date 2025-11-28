import Category from './Category/Category'
import Price from './Price/Price'
import Colors from './Colors/Colors'
import './Sidebar.css'
import { useMediaQuery } from 'react-responsive'
import { FiX } from 'react-icons/fi'
import { FilterContext } from '../context/FilterContext'
import { useContext, useState } from 'react'
const Sidebar = ({handleRadioChange}) => {
  const isMobile =   useMediaQuery({ query: '(max-width: 768px)' });
  const {sidebarOpen, setSidebarOpen} = useContext(FilterContext)
  return (
    <>
      <section className={`sidebar ${sidebarOpen ? 'sidebar-open' : ""}`}>
        <div className="logo-container">
          <h1>🛒</h1>
          {isMobile && <FiX className='close-icon' onClick={() => setSidebarOpen(false)} />}
        </div>
        <Category handleRadioChange={handleRadioChange} />
        <Price handleRadioChange={handleRadioChange} />
        <Colors handleRadioChange={handleRadioChange} />
      </section>
    </>
  )
}

export default Sidebar