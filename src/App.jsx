import React, { useState } from 'react';
import Navigation from './Navigation/Nav';
import Products from './products/Products';
import Recommended from './Recommended/Recommended';
import Sidebar from './Sidebar/Sidebar';

import { FilterProvider } from './context/FilterContext.jsx';

const App = () => {

  return (
    <FilterProvider>
      <Sidebar />
      <Navigation />
      <Recommended />
      <Products />
    </FilterProvider>
  );
};

export default App;
