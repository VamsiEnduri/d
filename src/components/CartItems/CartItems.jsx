import React, { useContext } from 'react'
import { IoTrashOutline } from "react-icons/io5";
import { cntxt } from '../../ContextAmp';

const CartItems = ({cartItems}) => {
  const {setCartItems}=useContext(cntxt)
  console.log(cartItems)

  const deleteItem=(id)=>{
  let c=confirm("are you sure to dlete ?")
  if (c){
     let filteredCartItems= cartItems.filter((x)=>x.id != id)
   setCartItems(filteredCartItems)
  }
  
  }

  const increCartItemCount=(id)=>{

    let updated=cartItems.map((x)=>{
      if (x.id== id){
        return {...x,quantity:x.quantity+1}
      }
      return x
    })
    setCartItems(updated)

  }
  const decrCartItemCount=(id)=>{
        let updated=cartItems.map((x)=>{
      if (x.id== id){
        return {...x,quantity:x.quantity-1}
      }
      return x
    })

    let filtered = updated.filter((x) => x.quantity > 0)
    setCartItems(filtered)
  }

  if(cartItems.length == 0){
    return <h3>no cart items</h3>
  }
  return (
    <div>
      {cartItems.length > 0 ? cartItems.map((x,index) => {
        return (
          <div key={index}>
            <img src={x.image} alt="" width={200} />
            <p>{x.name}</p>

            <button onClick={()=>decrCartItemCount(x.id)}>-</button>

            {x.quantity}

            <button onClick={()=>increCartItemCount(x.id)}>+</button>

            <button onClick={()=>deleteItem(x.id)}>
              <IoTrashOutline />
            </button>
          </div>
        )
      }): "no items found"}
    </div>
  )
}

export default CartItems