import CategoryFilter from "../composants/CategoryFilter.jsx";
import {useState} from "react";

export default function ProductList({onAdd,onDelete}){

    return(
        <div className="product-list">
        <div className="text-productList">
            <h1>Explorez notre Boutique</h1>
            <p>Trouvez les meilleurs outils et ressources pour propulser votre <br/> apprentissage vers de nouveaux sommets.</p>
        </div>
         <CategoryFilter onAdd={onAdd} onDelete={onDelete}/>
        </div>
    )
}