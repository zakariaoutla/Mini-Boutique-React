import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";
import Header from "./composants/Header.jsx";
import ProductList from "./pages/ProductList.jsx";
import Cart from "./pages/Cart.jsx";
import { products as initialProducts } from './assets/Data/products'

function App() {

    const [cart, setCart]=useState([])
    const [product, setProduct] = useState(initialProducts)

    const addToCard = (productToAdd)=>{
        setCart((prevCart)=>[...prevCart, productToAdd]);
    }
    const deleteToCart = (id)=>{
        setCart((prevCart)=> prevCart.filter(item => item.id !== id));
    }

  const deleteProduct = (id)=>{
        setProduct((prevList)=>prevList.filter(product=>product.id !==id));
        deleteToCart(id);
  }

  return (
    <>
        <Header  cartCount={cart.length}/>
        <Routes>
            <Route path="/" element={<ProductList products={product} onAdd={addToCard} onDelete={deleteProduct}/>}/>
            <Route path="/cart" element={<Cart cartItems={cart} deletCart={deleteToCart} />}/>
        </Routes>


    </>
  )
}

export default App
