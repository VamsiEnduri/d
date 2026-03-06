import React,{createContext,useState} from 'react'

export const cntxt=createContext()

const ContextAmp = ({child}) => {
     const [cartItems,setCartItems]=useState([])
     const [recipesData, setRecipesData] = useState([]);
  return (
    <cntxt.Provider value={{cartItems,setCartItems,recipesData,setRecipesData}}>{child}</cntxt.Provider>
  )
}

export default ContextAmp