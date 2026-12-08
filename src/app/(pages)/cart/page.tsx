"use client";
import Link from "next/link";
import {
  ArrowLeft,
  ImageIcon,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useContext, useEffect, useState } from "react";
import { clearUserCart, getLoggedUserCart } from "@/actions/cart.actions";
import { CartDataI, CartProductI } from "@/types/cart.type";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import CartItem from "@/components/cart/cartitem";
import { Separator } from "@/components/ui/separator";
import OrderSummary from "@/components/cart/orderSummary";
import { CartContext } from "@/context/cartContext";




export default function CartPage() {
  const [products, setProducts] = useState<CartProductI[] | []>([]);
  const [isloading, setIsloading] = useState(true);

  const [cartData, setCartData] = useState<CartDataI | null>(null);
  
  const {handelCart} = useContext(CartContext)!;

  async function getCart() {
    setIsloading(true);
    try {
      const response: CartDataI = await getLoggedUserCart();
      console.log(response);
      setCartData(response);
      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setIsloading(false);
    }
  }

  useEffect(() => {
    getCart();
  }, []);

  async function clearCart() {
    
    try {
      const response = await clearUserCart();
      console.log(response);
      setProducts(response.data.products);
      toast.success(response.message);
      handelCart();
    } catch (error) {
      console.log(error);
      toast.error("Faild to clear cart");
    }
  }

  if (isloading) {
    return (
      <>
        <div className="flex flex-col gap-4 justify-center items-center h-screen">
          <h2 className="text-5xl font-black">Loading ........</h2>
          <Spinner className="size-7" />
        </div>
      </>
    );
  }

  if (products.length === 0) {
    return (
      <>
        <div className="flex flex-col gap-4 justify-center items-center h-screen">
          <Button variant="link" className="text-6xl">
            <Link
              href="/products"
              className="flex flex-col gap-4 justify-center items-center"
            >
              Go Shopping <ShoppingCart className="size-9" />
            </Link>
          </Button>
        </div>
      </>
    );
  }

  return (
    <div className="container mx-auto my-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">Shopping Cart</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="my-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShoppingCart className="size-6" />
          </span>
          <h1 className="font-heading text-3xl font-bold">Shopping Cart</h1>
        </div>
        <p className="mt-2 text-muted-foreground">
          You have <span className="font-semibold text-primary">1 item</span> in
          your cart
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Cart items */}
        <div className="col-span-12 space-y-4 lg:col-span-8">
          {products.map((product) => (
            <CartItem
              key={product._id}
              setProducts={setProducts}
              product={product}
              setCartData={setCartData}
            />
          ))}

          <Separator />

          <div className="flex items-center justify-between">
            <Link
              href="/products"
              className="flex items-center gap-2 text-primary hover:underline"
            >
              <ArrowLeft className="size-4" />
              Continue Shopping
            </Link>
            <Button onClick={clearCart} variant="ghost" className="text-muted-foreground">
              <Trash2 />
              Clear all items
            </Button>
          </div>
        </div>

        {/* Order summary */}
        <OrderSummary cartData = {cartData!} isCheckOut = {false} />
      </div>
    </div>
  );
}