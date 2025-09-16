import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/productsSlice";
import { useEffect, useState } from "react";
import { addToCart } from "../features/cartSlice";

export default function Products(){

const dispatch = useDispatch();

const {items,status} = useSelector((state) => state.products);

const[popUp,setPopUp] = useState(false);

useEffect(() => {
  if(status === "idle"){
  dispatch(fetchProducts());
 
}
      if(popUp){
      const timer = setTimeout(() => setPopUp(false), 1000);
      //  console.log("Popup shown:", popUp); 
      return () => clearTimeout(timer);
      }

},[status,dispatch,popUp]);

if(status === "loading") 
  return
 <p>LoadingProducts....</p>;
   
return(
    <>
  
  {popUp && 
  (
  <div className="popup">{popUp}</div>
  )
}
  <div id="container"> 
   {items.map((p)=> ( 
    <div key={p.id} className="items">
      <h2 className="heading-desc">{p.title}</h2>
      
    <img src={p.image} alt={p.title} className="item-img"/>
    
    <span style={{fontSize:"0.75rem", color:"green",fontWeight:"bolder"}} >${p.price}</span>
     
    <button className="btn-2" onClick={() =>{ dispatch(addToCart(p))
    setPopUp("Item is added successfully")
    }}>Add to Cart</button>

    </div>
  ))}
      </div>
    </>
  );
}