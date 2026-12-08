"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import {
  Heart,
  Leaf,
  Menu,
  Search,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavbarLinks } from "@/components/common/navbar-links";
import { cn } from "@/lib/utils";
import { signOut, useSession } from "next-auth/react";
import { Spinner } from "../ui/spinner";
import { Badge } from "../ui/badge";
import { CartContext } from "@/context/cartContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
const session=useSession();
  const {noOfCartItems} = useContext(CartContext)!
  function signoutUser(){
   signOut({redirect:true , callbackUrl:"/login"})
  }


  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2 md:h-20 md:gap-4">
          <Link
            href="/"
            aria-label="FreshCart home"
            className="flex shrink-0 items-center gap-2"
          >
            <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
              <Leaf aria-hidden="true" className="size-5" />
            </span>
            <span className="text-xl font-bold tracking-tight text-foreground">
              Fresh<span className="text-primary">Cart</span>
            </span>
          </Link>

          <form
            action="/products"
            role="search"
            className="hidden max-w-xl flex-1 items-center lg:flex"
          >
            <label htmlFor="desktop-product-search" className="sr-only">
              Search products
            </label>
            <input
              id="desktop-product-search"
              name="q"
              type="search"
              placeholder="Search for products"
              className="h-10 min-w-0 flex-1 rounded-l-md border border-r-0 bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="submit" size="sm" className="h-10 rounded-l-none">
              <Search aria-hidden="true" />
              Search
            </Button>
          </form>

          <NavbarLinks className="hidden shrink-0 items-center gap-1 whitespace-nowrap lg:flex" />

          <div className="flex shrink-0 items-center gap-1">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="hidden lg:inline-flex"
            >
              <Link href="/login" aria-label="Account">
                <UserRound aria-hidden="true" />
              </Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Wishlist"
              className="relative"
            >
              <Heart aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Shopping cart"
              className="relative"
            >
              <div className="relative">
                <ShoppingCart aria-hidden="true" />
                <Badge  className="absolute top-[-15px] right-[-20px] text-md p-2">

                  {noOfCartItems}
                </Badge>
              </div>
            </Button>
            {session.status=="loading"?<Spinner/>:session.status==="authenticated"?
             <>
             <Button onClick={signoutUser} variant="destructive">Logout</Button>
             
             
             </>:
              <>
            <Button variant="default">
              <Link href="/login">
            Login
            </Link>
            </Button>
             <Button variant="default">
              <Link href="/register">
            Register
            </Link>
            </Button>
           </>
          
          }
          
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="lg:hidden"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? (
                <X aria-hidden="true" />
              ) : (
                <Menu aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        <form
          action="/products"
          role="search"
          className="flex items-center pb-3 lg:hidden"
        >
          <label htmlFor="mobile-product-search" className="sr-only">
            Search products
          </label>
          <div className="relative w-full">
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="mobile-product-search"
              name="q"
              type="search"
              placeholder="Search for products"
              className="h-10 w-full rounded-md border bg-background pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </form>

        <div
          id="mobile-navigation"
          className={cn(
            "border-t py-2 lg:hidden",
            isMenuOpen ? "block" : "hidden",
          )}
        >
          <NavbarLinks
            className="flex flex-col"
            linkClassName="w-full"
            onLinkClick={() => setIsMenuOpen(false)}
          />
        </div>
      </div>
    </header>
  );
}