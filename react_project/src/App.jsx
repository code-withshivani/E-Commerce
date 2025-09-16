import "./App.css";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import {Routes,Route } from "react-router-dom";

export default function App() {
  return(<div>

<div><Navbar/></div>

  <Routes>
    <Route path="/" element={<Products/>} /> 
    <Route path="/cart" element={<Cart/>}/>
    <Route path="*" element={<div className="h-screen w-full flex justify-center items-center text-3xl font-bold ">Page Not Found</div>}/>
  </Routes>
   
 </div>);
}