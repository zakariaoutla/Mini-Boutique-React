export default function ProductCard({props}){
    return(
        <>
            <div className="card">
                <img src={props.image} alt="Laptop" className="product-img"/>

                <div className="card-body">
                    <span className="badge">{props.category}</span>

                    <div className="price">{props.price}Dh</div>

                    <h2>{props.name}</h2>

                    <p>
                        {props.description}
                    </p>

                    <button className="btn-primary">
                         Ajouter au panier
                    </button>

                    <button className="btn-danger">
                        Supprimer du catalogue
                    </button>
                </div>
            </div>

        </>
    )
}