
export default function ProductCard({props, onAdd,onDelete}){
    return(
        <>
            <div className="card">
                <img src={props.image} alt={props.name} className="product-img"/>

                <div className="card-body">
                    <span className="badge">{props.category}</span>

                    <div className="price">{props.price}Dh</div>

                    <h2>{props.name}</h2>

                    <p>
                        {props.description}
                    </p>

                    <button className="btn-primary" onClick={()=>onAdd(props)}>
                         Ajouter au panier
                    </button>

                    <button className="btn-danger" onClick={()=>onDelete(props.id)}>
                        Supprimer du catalogue
                    </button>
                </div>
            </div>

        </>
    )
}