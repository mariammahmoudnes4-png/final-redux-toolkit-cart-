import React, {  useEffect } from 'react';
import Header from "./compnents/Header";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Notfound from "./pages/Notfound";
import Shop from "./pages/Shop";
import { Routes, Route } from "react-router-dom";

const App = () => {
  
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Cart" element={ <Cart />} />
        <Route path="/Shop" element={ <Shop />} />
        <Route path="*" element={<Notfound />} />

      </Routes>
    </div>
  );
};

export default App