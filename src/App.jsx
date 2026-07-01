import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";
import Header from "./composants/Header.jsx";
import ProductList from "./pages/ProductList.jsx";
import Cart from "./pages/Cart.jsx";

function App() {

    const [count, setCount]=useState(0)

    const addToCard = ()=>{
        setCount(count+1)
    }
  const deleteToCart=()=>{
        setCount(count - 1)
  }

  return (
    <>
        <Header  count={count}/>
        <Routes>
            <Route path="/" element={<ProductList onAdd={addToCard} onDelete={deleteToCart}/>}/>
            <Route path="/cart" element={<Cart/>}/>
        </Routes>


    </>
  )
}

export default App
