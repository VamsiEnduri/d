import Nav from "./components/Nav/Nav";
import Home from "./Pages/Home/Home";
import { Route, Routes } from "react-router-dom";
import Recipes from "./components/Recipes/Recipes";
import CartItems from "./components/CartItems/CartItems";
import FavItems from "./components/FavItems/FavItems";
import { useContext } from "react";
import { cntxt } from "./ContextAmp";
const App = () => {
  const {cartItems,setCartItems}=useContext(cntxt)
  return (
    <div>
      <Nav cartItems={cartItems} />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/recipes" element={<Recipes   />}/>
        <Route path="/cart_items" element={<CartItems cartItems={cartItems}/>}/>
      </Routes>
    </div>
  );
};

export default App;
