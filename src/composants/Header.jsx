import Logo from "./Logo.jsx";
import { Link } from "react-router-dom";

export default function Header({cartCount}){
    return(
        <header>
        <nav>
            <Logo/>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/about">About</Link></li>
            </ul>
            <div className="cart">
                <Link  to="/cart"><i className="fa-solid fa-cart-arrow-down fa-xl"></i></Link>
                <p>{cartCount}</p>
            </div>
        </nav>
            <hr/>
        </header>
    )
}