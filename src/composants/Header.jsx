import Logo from "./Logo.jsx";

export default function Header(){
    return(
        <>

        <nav>
            <Logo/>
            <ul>
                <li><a href="">Home</a></li>
                <li><a href="">Products</a></li>
                <li><a href="">About</a></li>
            </ul>
            <div>
                <i className="fa-solid fa-cart-arrow-down fa-xl"></i>
            </div>
        </nav>
            <hr/>
        </>
    )
}