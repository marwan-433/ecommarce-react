"use client"
import { addProductToCart } from '@/actions/cart.actions';
import { Button } from '../ui/button'
import { toast } from 'sonner';
import { useContext, useState } from 'react';
import { Spinner } from '../ui/spinner';
import { CartContext } from '@/context/cartContext';
import { useRouter } from 'next/navigation';

export default function AddToCartBtn({productId} : { productId : string }) {
  const router = useRouter()
  const {handelCart} = useContext(CartContext)!
   const [isLoading , setisLoading] = useState(false)
  async function addToCart (id:string) {
    setisLoading(true)
    try {
      const response = await addProductToCart(id);
      console.log(response);
      toast.success(response.message)
      handelCart()
    } catch (error : any) {
      console.log(error);
      toast.error(error.message)
      router.push("/login")
    }finally{
      setisLoading(false)
    }
  }

  return (
    <>
      <Button onClick={()=>addToCart(productId)} className="w-full">

        {isLoading?<><span className='flex items-center'>isloading...<Spinner/></span></>:"add to cart"}
      </Button>
    </>
  )
}