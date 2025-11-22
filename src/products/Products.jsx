import React, { useContext } from 'react'
import './Products.css'
import { AiFillStar } from 'react-icons/ai'
import { BsFillBagHeartFill } from 'react-icons/bs'
import { FilterContext } from '../context/FilterContext'

const Products = () => {
  const { result } = useContext(FilterContext);
  return (
    <>
      <section className="card-container">{result}</section>
    </>
  )
}

export default Products