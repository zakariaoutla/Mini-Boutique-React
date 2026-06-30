import ProductCard from "./ProductCard.jsx";
import {products} from "../assets/Data/products.js"

export default function CategoryFilter(){
    return(
        <>
            <div className="categoryFilter">
                <ul><li><a>Tous</a></li></ul>
                <ul><li><a>Électronique</a></li></ul>
                <ul><li><a>Vêtements</a></li></ul>
                <ul><li><a>Accessoires</a></li></ul>
            </div>
            <div className="product-card">
                {products.map((product)=>(
                    <ProductCard props={product}/>
                ))}
            </div>

        </>
    )
}