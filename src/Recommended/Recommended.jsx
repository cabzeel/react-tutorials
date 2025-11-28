import React, { useContext } from 'react'
import './Recommended.css'
import { FilterContext } from '../context/FilterContext'
import Button from '../components/Button'

const Recommended = () => {
  const { handleBtnClick } = useContext(FilterContext)
  return (
    <>
      <div className='recommended'>
        <h2 className='recommended-title'>Recommended</h2>
        <div className="recommended-flex">
        <button className='btn'>All</button>
          <Button handleBtnClick={handleBtnClick} value='Nike' title="Nike" />
          <Button handleBtnClick={handleBtnClick} value='Adidas'  title="Adidas"/>
          <Button handleBtnClick={handleBtnClick} value='Puma' title="Puma" />
          <Button handleBtnClick={handleBtnClick} value='Vans'  title="Vans"/>
        </div>
      </div>
    </>
  )
}

export default Recommended