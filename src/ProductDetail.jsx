import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct]  = useState();

  const getProductDetail = async () => {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setProduct(response.data)
    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(()=>{
    getProductDetail()
  },[])
  return (
    <div className='text-center mt-5'>
      <img src={product?.image} alt="" />
      <h4>{product?.title}</h4>
      <p>{product?.price}</p>
      <p>{product?.description}</p>
    </div>
  )
}

export default ProductDetail