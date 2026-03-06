import React, { useContext } from "react";
import "./Nav.css";
import { BsCart3 } from "react-icons/bs";
import {Link} from "react-router-dom"
import { FaRegHeart } from "react-icons/fa";
import { cntxt } from "../../ContextAmp";
const Nav = () => {
  const {cartItems}=useContext(cntxt)
  return (
    <div className="nav-Container">
      <h2>vamsiSolutions</h2>

      <div className="nav_links">
        <Link to="/">Home</Link >
        <Link to="/recipes">Recipes</Link >
        <Link to="/cart_items"><BsCart3 /> {cartItems.length}</Link>
      </div>
    </div>
  );
};

export default Nav;
