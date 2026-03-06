import Nav from "./components/Nav/Nav";
import Home from "./Pages/Home/Home";
import { Route, Routes } from "react-router-dom";
import Recipes from "./components/Recipes/Recipes";
import CartItems from "./components/CartItems/CartItems";
import FavItems from "./components/FavItems/FavItems";

const App = () => {
  // const {cartI
  return (
    <div>
      <Nav  />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/recipes" element={<Recipes   />}/>
        <Route path="/cart_items" element={<CartItems/>}/>
      </Routes>
    </div>
  );
};

export default App;
