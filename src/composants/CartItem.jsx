import {useState} from "react";

export default function CartItem({props, deletCart}){

    const[quantity, setQuantity] = useState(1)

    const increseQuantity = ()=>{
        setQuantity(quantity + 1)
    }
    const decreseQuantity = ()=>{
        if (quantity > 1){
            setQuantity(quantity - 1)
        }
    }

    const lineTotal = (props.price * quantity).toFixed(2)

    return(
        <>
            <div className="cart-item-info">
                <div className="cart-item-image">
                    <img src={props.image} alt={props.name}/>
                    <div className="cart-item-category">
                        <h1>{props.name}</h1>
                        <p className="cart-item-p">{props.category}</p>
                        <button className="btn-delete-link" onClick={()=>deletCart(props.id)}>
                            <i className="fa-solid fa-trash"></i> Retirer
                        </button>
                    </div>
                </div>
                <div className="cart-item-price">
                    <h1>{lineTotal} Dh</h1>
                    <div className="btn-cart">
                        <button onClick={decreseQuantity} aria-label="Diminuer la quantité">−</button>
                        <p>{quantity}</p>
                        <button onClick={increseQuantity} aria-label="Augmenter la quantité">+</button>
                    </div>

                </div>
            </div>
        </>
    )
}