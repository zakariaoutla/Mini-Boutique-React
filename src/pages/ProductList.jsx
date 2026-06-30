import CategoryFilter from "../composants/CategoryFilter.jsx";

export default function ProductList(){
    return(
        <>
        <div className="text-productList">
            <h1>Explorez notre Boutique</h1>
            <p>Trouvez les meilleurs outils et ressources pour propulser votre <br/> apprentissage vers de nouveaux sommets.</p>
        </div>
         <CategoryFilter/>
        </>
    )
}