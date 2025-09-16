 import { useDispatch, useSelector } from "react-redux";
 import { MdDelete } from "react-icons/md";
import { decreaseQuantity, increaseQuantity, removeFromCart } from "../features/cartSlice";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Cart(){
 
  const dispatch = useDispatch();
  const cart = useSelector((state) =>state.cart);

  const total = cart.reduce((sum,i) => sum + i.price * i.quantity,0);

  const[popUp,setPopUp] = useState(false);

     useEffect(() => {
      if(popUp){
      const timer = setTimeout(() => setPopUp(false), 2000);
      //  console.log("Popup shown:", popUp); 
      return () => clearTimeout(timer);
      }
  }, [popUp]);

return(
  <>
  {popUp && <div className="popup">{popUp}</div>} 
  <div className="cart-container">
{cart.length === 0 ? (
  <p style={{textAlign:"center",marginTop:"5vh",fontSize:"4rem"}}>No item in carts</p>

) : (cart.map((item) => 
<div key={item.id} className="cart-products">
  <div className="cart-img">
    <img src={item.image} alt={item.title} className="cart-img"/></div>
    
    <div className="cart-details"><h2>{item.title}</h2> 
    <p>{item.description}(x{item.quantity}) </p> 
    <span className="price">${item.price}</span>
    
    <button onClick={() => 
{dispatch(removeFromCart(item.id))
setPopUp("Item is delete") 
}} className="delete-btn"><MdDelete /></button>
</div>
{/* <button onClick={() =>{ 
  dispatch(increaseQuantity(item.id));
}}>+</button>

   <button onClick={() => 
    dispatch(decreaseQuantity(item.id))}>-</button> */}


{/* <button onClick={() => 
{dispatch(removeFromCart(item.id))
setPopUp("Item is delete") 
}}><MdDelete /></button> */}

  </div>
  
  ))}
 
 <div className="cart-summary">

<h3>your Cart Summary</h3>

<h3 >Total:${total.toFixed(2)}</h3>

<NavLink to="/">
<button className="btn-1">Shop Now</button>
</NavLink>
</div>
</div>
  </>
)


}