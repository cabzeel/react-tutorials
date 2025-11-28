import { useState, createContext } from "react";
import Products from '../constants/data'
import Card from "../components/Card";
import { useMediaQuery } from "react-responsive";

export const FilterContext = createContext();

export const FilterProvider = ({children}) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const isMobile = useMediaQuery({query: '(max-width: 768px)'});

  const [sidebarOpen, setSidebarOpen] = useState(false);

//input filter
  const [query, setQuery] = useState('');
  const handleInputChange = (e) => {
    setQuery(e.target.value)
  };
  const filteredItems = Products.filter((product) => (
    product.title.toLocaleLowerCase().indexOf(query.toLocaleLowerCase()) !== -1
  ))
// radio filter
  const handleRadioChange = (e) => {

 
    if(isMobile) setSidebarOpen(false);
    setSelectedCategory(e.target.value);

  }
//buttons filter
  const handleBtnClick = (e) => setSelectedCategory(e.target.value);

  const filteredData = (products, selected, query) => {
    let filteredProducts = products;
//filter input
    if(query) {
      filteredProducts = filteredItems;
    }
//selected filter
    if(selected) {
      filteredProducts = filteredProducts.filter(({title, company, color, category, newPrice}) =>
        category === selected || 
        title === selected || 
        newPrice === selected || 
        color === selected || 
        company === selected
      )
    }

    return filteredProducts.map(({img, title, star, reviews, prevPrice, newPrice}, index) => (
      <Card
        key={index} 
        img={img}
        title = {title}
        star = {star}
        reviews = {reviews}
        prevPrice = {prevPrice}
        newPrice = {newPrice}
      />
    ))
  }
  const result = filteredData(Products, selectedCategory, query);

  return (
    <FilterContext.Provider value={{result, handleBtnClick, handleRadioChange, handleInputChange, query, sidebarOpen, setSidebarOpen}}>
      {children}
    </FilterContext.Provider>
  )
}