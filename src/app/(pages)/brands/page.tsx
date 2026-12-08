"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Building2 } from "lucide-react";
import { getAllBrands } from "@/actions/brands.actions";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import type { BrandI } from "@/types/brand.type";

type BrandPageResult = {
  page: number;
  attempt: number;
  brands: BrandI[];
  totalBrands: number;
  numberOfPages: number;
  error: string | null;
};

function LoadingState() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <h2 className="text-5xl font-black">Loading ........</h2>
      <Spinner className="size-7" />
    </div>
  );
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to load brands. Please try again.";
}

function BrandsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedPage = Number(searchParams.get("page") ?? "1");
  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const [retryCount, setRetryCount] = useState(0);
  const [pageResult, setPageResult] = useState<BrandPageResult | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadBrands() {
      try {
        const response = await getAllBrands(currentPage);
        if (!Array.isArray(response.data) || !response.metadata) {
          throw new Error("Unable to load brands. Please try again.");
        }

        if (isActive) {
          setPageResult({
            page: currentPage,
            attempt: retryCount,
            brands: response.data,
            totalBrands: response.results,
            numberOfPages: response.metadata.numberOfPages,
            error: null,
          });
        }
      } catch (caughtError) {
        console.error(caughtError);
        if (isActive) {
          setPageResult({
            page: currentPage,
            attempt: retryCount,
            brands: [],
            totalBrands: 0,
            numberOfPages: 0,
            error: getErrorMessage(caughtError),
          });
        }
      }
    }

    void loadBrands();
    return () => {
      isActive = false;
    };
  }, [currentPage, retryCount]);

  const hasCurrentResult =
    pageResult?.page === currentPage && pageResult.attempt === retryCount;
  const isLoading = !hasCurrentResult;
  const error = hasCurrentResult ? pageResult.error : null;
  const brands = hasCurrentResult ? pageResult.brands : [];
  const totalBrands = hasCurrentResult ? pageResult.totalBrands : 0;
  const numberOfPages = hasCurrentResult ? pageResult.numberOfPages : 0;

  if (isLoading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h2 className="text-3xl font-black">Unable to load brands</h2>
        <p className="text-muted-foreground">{error}</p>
        <Button onClick={() => setRetryCount((count) => count + 1)}>
          Try again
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
            <BreadcrumbPage className="font-bold">Brands</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="my-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Building2 className="size-6" />
          </span>
          <h1 className="font-heading text-3xl font-bold">Brands</h1>
        </div>
        <p className="mt-2 text-muted-foreground">
          Browse all {totalBrands} brands
        </p>
      </div>

      {brands.length === 0 ? (
        <div className="flex min-h-64 items-center justify-center">
          <p className="text-xl font-semibold text-muted-foreground">
            No brands found on this page.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand) => (
            <Card
              key={brand._id}
              className="group relative mx-auto h-full w-full max-w-sm overflow-hidden pt-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Image
                src={brand.image}
                alt={brand.name}
                width={400}
                height={300}
                className="aspect-video w-full bg-background object-contain p-6 transition-transform duration-300 group-hover:scale-105"
              />
              <CardHeader className="items-center">
                <CardTitle className="text-center text-lg font-semibold">
                  {brand.name}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      {numberOfPages > 1 && (
        <div className="my-8 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            disabled={currentPage <= 1}
            onClick={() => router.push(`/brands?page=${currentPage - 1}`)}
          >
            Previous
          </Button>
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {numberOfPages}
          </p>
          <Button
            variant="outline"
            disabled={currentPage >= numberOfPages}
            onClick={() => router.push(`/brands?page=${currentPage + 1}`)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

export default function BrandsPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <BrandsContent />
    </Suspense>
  );
}
