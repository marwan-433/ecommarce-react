"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getAllCategories } from "@/actions/categories.actions";
import type { CategoryI } from "@/types/category.type";
import { ShoppingBag, Tags } from "lucide-react";

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to load categories. Please try again.";
}

async function requestCategories(): Promise<CategoryI[]> {
  const response = await getAllCategories();
  if (!response || !Array.isArray(response.data)) {
    throw new Error("Unable to load categories. Please try again.");
  }
  return response.data;
}

export default function AllCategoriesPage() {
  const [categories, setCategories] = useState<CategoryI[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadCategories() {
      try {
        const response = await requestCategories();
        if (isActive) setCategories(response);
      } catch (caughtError) {
        console.error(caughtError);
        if (isActive) setError(getErrorMessage(caughtError));
      } finally {
        if (isActive) setIsLoading(false);
      }
    }

    void loadCategories();
    return () => {
      isActive = false;
    };
  }, []);

  async function retryCategories() {
    setIsLoading(true);
    setError(null);

    try {
      setCategories(await requestCategories());
    } catch (caughtError) {
      console.error(caughtError);
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-5xl font-black">Loading ........</h2>
        <Spinner className="size-7" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h2 className="text-3xl font-black">Unable to load categories</h2>
        <p className="text-muted-foreground">{error}</p>
        <Button onClick={retryCategories}>Try again</Button>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <Button variant="link" className="text-5xl">
          <Link
            href="/products"
            className="flex flex-col items-center justify-center gap-4"
          >
            Browse Products <ShoppingBag className="size-9" />
          </Link>
        </Button>
      </div>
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
            <BreadcrumbPage className="font-bold">Categories</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="my-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Tags className="size-6" />
          </span>
          <h1 className="font-heading text-3xl font-bold">All Categories</h1>
        </div>
        <p className="mt-2 text-muted-foreground">
          Browse all {categories.length} product categories
        </p>
      </div>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => (
          <Card
            key={category._id}
            className="group relative mx-auto h-full w-full max-w-sm overflow-hidden pt-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <Image
              src={category.image}
              alt={category.name}
              width={400}
              height={300}
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <CardHeader className="items-center">
              <CardTitle className="text-center text-lg font-semibold">
                {category.name}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
