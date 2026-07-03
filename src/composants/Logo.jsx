import {Link} from "react-router-dom";

export default function Logo(){
    return(
        <>
          <Link to="/" style={{textDecoration:"none"}}><h1 className="logo">OutStore</h1> </Link>
        </>
    )
}