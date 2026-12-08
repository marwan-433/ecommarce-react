import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

import { ProductsI } from '@/types/products.type';

import { Button } from "@/components/ui/button"
import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { getAllProducts } from '@/services/products.services';
import AddToCartBtn from '@/components/cart/addToCartBtn';

export default async function Products() {
  const response = await getAllProducts();
  const products: ProductsI[] = response.data;
  console.log(products);

  return (
    <>
      <div className="container mx-auto">
        <div className="grid sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-12 my-6 gap-7">
          {products.map((product) => {
            return (
              <div key={product.id} className="col-span-3">
                <Card className="relative mx-auto w-full max-w-sm pt-0 h-full">
                  <div className="absolute z-30 aspect-video " />

                  <Link href={`/products/${product.id}`}>
                    <Image
                      src={product.imageCover}
                      alt={product.title}
                      width={400}
                      height={400}
                      className="relative z-20 aspect-video w-full object-cover brightness-60 dark:brightness-40"
                    />
                    <CardHeader>
                      <p>{product.category.name}</p>
                      <CardTitle>{product.title}</CardTitle>
                      <div className="flex">
                        {[0, 1, 2, 3, 4].map((star) => {
                          const filledStar = star < Math.floor(product.ratingsAverage)
                          return (
                            <Star
                              key={star}
                              className={filledStar ? "text-amber-400 fill-amber-400" : "text-gray-400 fill-gray-400"}
                            />
                          )
                        })}
                      </div>
                      <CardDescription>
                        {product.description}
                      </CardDescription>
                      <h3 className='text-2xl font-semibold'>{product.price} EGB</h3>
                    </CardHeader>
                  </Link>
                  <CardFooter>
                    <AddToCartBtn productId={product._id}/>
                  </CardFooter>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}