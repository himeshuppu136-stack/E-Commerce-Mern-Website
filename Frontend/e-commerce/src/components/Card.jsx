import axios from 'axios'
import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Card = ({name,description,image,price,productId}) => {
  const [counter,setCounter] = useState(false);
  const [quantity,setQuantity] = useState(1);
  const [activity,setActivity] = useState(0);
  const {user} = useContext(AuthContext);

  const navigate = useNavigate();

  const quantityCounter = async(flag) => {
    if(flag) setQuantity(prev => prev+1);
    else{
      if(quantity===1) setCounter(false);
      else setQuantity(prev => (prev-1));
    }
  }
  const addToCart = async ()=>{
    try {
      const res = await axios.post('/cart/add',{productId,quantity});
    } catch (error) {
      console.error("error in cart addition ",error)
    }
  }
  const buyNow = async ()=>{
    try {
      const res = await axios.post('/order/place',{productId,quantity,price});
    } catch (error) {
      console.error("error in placing order",error)
    }
  }
  const handleSubmit = async () => {
    try{
      if(activity) await addToCart();
      else await buyNow();
    }
    catch(error){
      console.error(error);
    }
    finally{
      setCounter(false);
      setQuantity(1);
    }
  }
  return (
    <div className="bg-gray-400 w-80 h-100 m-2 p-2 text-center rounded-2xl flex flex-col gap-2">
      <img src={image} className='w-full h-3/5 rounded-2xl' alt="product image" />
      <div>
        <div className='text-2xl font-bold'>
          {name}
        </div>
        <div className='m-1'>
          {description}
        </div>
      </div>
      <div className="">
        Price : {price}
      </div>
      {
        user?(
          counter ? 
        (
          <div className="flex gap-2 justify-center">
            <button className='bg-white border-2 w-6 h-8 rounded-md' onClick={() => {quantityCounter(0)}}>-</button>
            <input type="number" value={quantity} readOnly className='bg-white border-2 w-14 h-8 text-center rounded-md'/>
            <button className='bg-white border-2 w-6 h-8 rounded-md' onClick={() => {quantityCounter(1)}}>+</button>
            <button className='bg-white border-2 w-14 h-8 rounded-md' onClick={handleSubmit}>Enter</button>
          </div>
        )
        :
        (
          <div className="flex gap-4 justify-center">
            <button className='bg-white rounded-md w-26 h-8' onClick={()=>{setCounter(true); setActivity(1)}}>Add to cart</button>
            <button className='bg-white rounded-md w-26 h-8' onClick={()=>{setCounter(true); setActivity(0)}}>Buy Now</button>
          </div>
        )
        ):(
          <div className=" flex justify-center">
            <button className='w-52 h-8 rounded-md bg-white cursor-pointer' onClick={navigate('/login')}>
              Login
            </button>
          </div>
        )
        
      }
    </div>
  )
}

export default Card