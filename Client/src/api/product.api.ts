import { productAxiosInstance } from "../lib/axios";
import type {
  ApiResponse,
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from "../types/product.types";

export const getAllProducts = async (search: string, categoryId:string): Promise<Product[]> => {
  const response = await productAxiosInstance.get<ApiResponse<Product[]>>(
    "/products",
    {
      params: {
        search,
        categoryId,
      },
    }
  );
  return response.data.data;
};

export const createProduct = async (
  product: CreateProductRequest
): Promise<Product> => {
  const response = await productAxiosInstance.post<ApiResponse<Product>>(
    "/products",
    product
  );
  return response.data.data;
};

export const updateProductDetails = async (
  productId: number,
  product: UpdateProductRequest
): Promise<Product> => {
  const response = await productAxiosInstance.put<ApiResponse<Product>>(
    `/products/${productId}`,
    product
  );
  return response.data.data;
};

export const removeProduct = async (productId: number): Promise<void> => {
  await productAxiosInstance.delete<ApiResponse<null>>(
    `/products/${productId}`
  );
};
