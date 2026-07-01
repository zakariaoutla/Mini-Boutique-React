import Logo from "./Logo.jsx";
import { Link } from "react-router-dom";

export default function Header({count}){
    return(
        <header>
        <nav>
            <Logo/>
            <ul>
                <li><a href="">Home</a></li>
                <li><a href="">Products</a></li>
                <li><a href="">About</a></li>
            </ul>
            <div className="cart">
                <Link  to="/cart"><i className="fa-solid fa-cart-arrow-down fa-xl"></i></Link>
                <p>{count}</p>
            </div>
        </nav>
            <hr/>
        </header>
    )
}