import { productAxiosInstance } from "../lib/axios";
import type { Category } from "../types/category.types";
import type { ApiResponse } from "../types/product.types";


export const getAllCategories = async (): Promise<Category[]> => {
  const response = await productAxiosInstance.get<ApiResponse<Category[]>>("/categories");
  return response.data.data;
};