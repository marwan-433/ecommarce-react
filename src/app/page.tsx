"use client"
import { Button } from "@/components/ui/button";
import { RootState } from "@/redux/store";
import Image from "next/image";
import { useSelector } from "react-redux";
import Link from "next/link";

export default function Home() {

 

  return (
    <main className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-10">
      <section className="w-full max-w-2xl rounded-2xl border bg-card p-8 text-center shadow-sm">
        <h1 className="font-heading text-3xl font-bold">Shop by Brand</h1>
        <p className="mt-2 text-muted-foreground">
          Discover products from your favorite brands.
        </p>
        <Button asChild size="lg" className="mt-5">
          <Link href="/brands">Browse Brands</Link>
        </Button>
      </section>
    </main>
  );
}
