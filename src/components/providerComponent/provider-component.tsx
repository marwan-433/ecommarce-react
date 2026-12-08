"use client"
import React from 'react'
import Navbar from "@/components/common/navbar";
import { Toaster } from "sonner";
import AuthContextProvider from "@/context/AuthContext";
import CartContextProvider from "@/context/cartContext";
import { Provider } from 'react-redux'
import { store } from "@/redux/store";
export default function ProviderComponent({children}:{children:React.ReactNode}) {
  return (
   <>
    <AuthContextProvider>
        <CartContextProvider>
          <Provider store={store}>
         <Navbar />
        <Toaster position="top-right" richColors/>
        {children}
        </Provider>
        </CartContextProvider>
       </AuthContextProvider>



   </>
  )
}
