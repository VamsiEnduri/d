import React, {  useEffect } from "react";
import axios from "axios";
import { useContext } from "react";
import { cntxt } from "../../ContextAmp";
// import { data } from "react-router-dom";
import "./Recipes.css";
const Recipes = () => {
  const {recipesData,setRecipesData,setCartItems,cartItems}=useContext(cntxt)

  useEffect(() => {
    axios
      .get("https://dummyjson.com/recipes")
      .then((res) => {
        console.log(res.data.recipes);
        setRecipesData(res.data.recipes);
      })
      .catch((err) => console.log(err));
  }, []);

  console.log(recipesData, "recdata");

  function addItemToCart(cartAddingItem) {
    const existed=cartItems.find((x)=>x.id == cartAddingItem.id)
    if(existed){
      alert("alreded item added")
      let updated=cartItems.map((x)=>{
       return x.id == cartAddingItem.id && {...x,quantity:x.quantity+1} 
      })
      setCartItems(updated)
    }else{
      setCartItems([...cartItems,{...cartAddingItem,quantity:1}])
    }
  }

  return (
    <div className="cardsContainer">
      {recipesData.length > 0 ? (
        <>
          {recipesData.map((item, index) => {
            return (
              <div key={index} className="card">
                <img src={item.image} width={200} />
                <h4>{item.name}</h4>
                <p>{item.cuisine}</p>
                <span>{item.mealType[0]}</span>
                <div className="cardBtns">
                  <p onClick={() => addItemToCart(item)}>addToCart</p>
                  <p>addToFavs</p>
                </div>
              </div>
            );
          })}
        </>
      ) : (
        <h1>data is loading</h1>
      )}
    </div>
  );
};

export default Recipes;
