"use server";

import type { BrandI } from "@/types/brand.type";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

interface BrandsResponseI {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
    prevPage?: number;
  };
  data: BrandI[];
}

export async function getAllBrands(page: number = 1): Promise<BrandsResponseI> {
  if (!Number.isInteger(page) || page < 1) {
    throw new Error("Page must be a positive integer.");
  }

  const response = await fetch(`${baseUrl}/api/v1/brands?page=${page}`);
  const data: BrandsResponseI = await response.json();
  return data;
}
