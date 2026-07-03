import CategoryFilter from "../composants/CategoryFilter.jsx";

export default function ProductList({products,onAdd,onDelete}){

    return(
        <div className="product-list">
        <div className="text-productList">
            <h1>Explorez notre Boutique</h1>
            <p>Trouvez les meilleurs outils et ressources pour propulser votre <br/> apprentissage vers de nouveaux sommets.</p>
        </div>
         <CategoryFilter products={products} onAdd={onAdd} onDelete={onDelete}/>
        </div>
    )
}