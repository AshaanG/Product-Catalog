export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  categoryId: number;
  imageurl?:string;
}

export interface UpdateProductRequest {
  name?: string;
  description?: string;
  price?: number;
  categoryId?: number;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  categoryId: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}