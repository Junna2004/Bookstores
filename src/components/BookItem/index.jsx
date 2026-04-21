import './index.css'
import {Link} from "react-router";
import { MdOutlineStar } from "react-icons/md";
import { MdFavoriteBorder } from "react-icons/md";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { IoMdShuffle } from "react-icons/io";
import { FaStarHalfStroke } from 'react-icons/fa6';
const BookItem=(props)=>{
    const {bookObj}=props
    const{price,description,imageUrl,title}=bookObj;
    return(
        <li className="list">
        <Link className="link">
        <article class="book-card">
            <img  className="book-img" src={imageUrl}/>
            <div className="card-text">
                <h1>{title}</h1>
                <h3>$ {price}</h3>
                <div>
                     <MdOutlineStar color="orange"/>
                     <MdOutlineStar color="orange" />
                     <MdOutlineStar color="orange" />
                     <FaStarHalfStroke color="orange"/>
                </div>
                <p>{description}</p>
                <div className="btn-icon-cont">
                <button className="add-to-cart-btn">Add To Cart</button>
                <span className="icons-cont">
                    <span className="icons-bg">
                       <MdFavoriteBorder  className="icon"/>
                    </span>
                    <span className="icons-bg">
                    <IoMdShuffle className="icon" />
                    </span>
                    <span className="icons-bg">
                   <MdOutlineRemoveRedEye className="icon" />
                    </span>
                   
                </span>
            </div>
             </div>
        </article>
        </Link>
        </li>
    )
   

}
export default BookItem