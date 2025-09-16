 import React from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from 'react-redux';
import { NavLink} from 'react-router-dom';
 

 const Navbar = () => {

const cart = useSelector((state) => state.cart);

  const cartCount = cart.reduce((sum,item) => sum + item.quantity,0);

   return (
     <div className='container-fluid'>
      <div className="child-1">
        <img src="/logo.png" alt="logo" className='img-logo'/>
      </div>
      <div className="child-2">
        <NavLink to={"/"} className="nav-link">
        <div className="child-3">
               Home
          </div></NavLink> 
        <NavLink to="/Cart" className="nav-link">
          <FaShoppingCart style={{color:"white", fontSize:"25px"}}/>
        {cartCount > 0 && (
          <span className="cart-count">
            <sup style={{color:"white",fontWeight:"bolder",fontSize:"16px"}}>{cartCount}</sup>
          </span>
        )}
       </NavLink>
      </div>
     </div>
   )
 }
 
 export default Navbar