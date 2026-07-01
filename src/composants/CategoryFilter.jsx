import ProductCard from "./ProductCard.jsx";
import {products} from "../assets/Data/products.js"
import {useState} from "react";

export default function CategoryFilter({onAdd , onDelete}){
    const [category, setCategory] = useState("Tous")

    const filterCategory = category ==="Tous"? products : products.filter((product)=>product.category=== category);

    return(
        <>
            <div className="categoryFilter">
                <ul>
                    <li onClick={()=>setCategory("Tous")}><a>Tous</a></li>
                    <li onClick={()=>setCategory("Électronique")}><a>Électronique</a></li>
                    <li onClick={()=>setCategory("Vêtements")}><a>Vêtements</a></li>
                    <li onClick={()=>setCategory("Accessoires")}><a>Accessoires</a></li>
                </ul>
            </div>
            <div className="product-card">

                {filterCategory.map((product)=>(
                    <ProductCard key={product.id} props={product} onAdd={onAdd} onDelete={onDelete}/>
                ))}
            </div>

        </>
    )
}