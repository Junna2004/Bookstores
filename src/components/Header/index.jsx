import './index.css'
import {Link} from "react-router"
import { FaCartShopping } from "react-icons/fa6";
 import { MdFavoriteBorder } from "react-icons/md";
  const Header=()=>{
    return (
        <header>
            <nav>
             <div className="logo-container">
                <img src="https://img.freepik.com/premium-vector/book-company-logo-design_121452-189.jpg"/>
                
                <p className="logo-text">Bookle</p>
                
            </div>
            <div>
                <ul className="nav-links">
                    <li><Link to="/" className="nav-link">Home</Link> </li>
                   <li><Link to="/books" className="nav-link">Shop</Link></li> 
                    <li><Link to="/cart"  className="nav-link" >Cart</Link></li>
                   
                </ul>
            </div>
                <div className="icons-container">
                    <div>
                        <MdFavoriteBorder />
                        </div>
                    <div><FaCartShopping />
                    </div>
                   
                </div>
                 <div>
                <button>Sign Out</button>
            </div>

           
            </nav>
           
            

        </header>
    )
  }
  export default Header
















  