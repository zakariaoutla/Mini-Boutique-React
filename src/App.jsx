import { useState } from 'react'
import './App.css'
import Header from "./composants/Header.jsx";
import ProductList from "./pages/ProductList.jsx";

function App() {

  return (
    <>
      <Header/>
      <ProductList/>
    </>
  )
}

export default App
