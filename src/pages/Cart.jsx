import CartItem from "../composants/CartItem.jsx";
import { Link } from "react-router-dom";


export default function Cart({cartItems, deletCart}){

   const articles = cartItems.reduce((total, product)=>{
       return total + product.price
   },0)

    const livristion = 10;

   const allTotal = articles+livristion;

    return(
        <>
            <div className="page-cart">
               <div className="title-cart">
                   <h1>Votre Panier</h1>
                   <p>Gérez vos sélections avant de finaliser votre apprentissage.</p>
               </div>
                <div className="panier">
                    <div className="cart-item">
                        {cartItems.map((product)=>(
                            <CartItem key={product.id} props={product} deletCart={deletCart}/>
                        ))}

                    </div>
                    <div className="total-command">
                        <h2>Résumé de la commande</h2>

                        <div className="shipping-progress">
                            <div className="shipping-progress-track">
                                <div className="shipping-progress-fill"></div>
                            </div>
                        </div>

                        <div className="summary-row">
                            <span>Articles</span>
                            <span>{articles}Dh</span>
                        </div>
                        <div className="summary-row">
                            <span>Livraison</span>
                            <span>{livristion}Dh</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-row summary-total">
                            <span>Total</span>
                            <span>{allTotal}Dh</span>
                        </div>

                        <button className="btn-primary btn-checkout">
                            Passer la commande <i className="fa-solid fa-arrow-right"></i>
                        </button>
                        <Link to="/" className="continue-shopping">Continuer mes achats</Link>
                    </div>
                </div>

            </div>
        </>
    )
}