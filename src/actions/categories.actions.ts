"use server";

import type { CategoryI } from "@/types/category.type";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

interface CategoriesResponseI {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
  };
  data: CategoryI[];
}

export async function getAllCategories(): Promise<CategoriesResponseI> {
  const response = await fetch(`${baseUrl}/api/v1/categories`);
  const data: CategoriesResponseI = await response.json();
  return data;
}
