import React, { useContext } from 'react'
import './Recommended.css'
import { FilterContext } from '../context/FilterContext'
import Button from '../components/Button'

const Recommended = () => {
  const { handleBtnClick } = useContext(FilterContext)
  return (
    <>
      <div>
        <h2 className='recommended-title'>Recommended</h2>
        <div className="recommended-flex">
          <Button onClick={handleBtnClick} 
            value='All'
          />
          <button onClick={handleBtnClick} className='btn'>Nike</button>
          <button onClick={handleBtnClick} className='btn'>Adidas</button>
          <button onClick={handleBtnClick} className='btn'>Puma</button>
          <button onClick={handleBtnClick} className='btn'>Vans</button>
        </div>
      </div>
    </>
  )
}

export default Recommended