import { create } from "zustand";
import type {
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from "../types/product.types";
import {
  createProduct,
  getAllProducts,
  removeProduct,
  updateProductDetails,
} from "../api/product.api";
import toast from "react-hot-toast";

interface ProductStore {
  products: Product[];
  isValid: boolean;
  isLoading: boolean;
  categoryId: number | undefined;
  searchTerm: string;
  setCategoryId: (categoryId: number | undefined) => void;
  setSearchTerm: (searchTerm: string) => void;
  fetchProducts: () => Promise<void>;
  createNewProduct: (product: CreateProductRequest) => Promise<Product>;
  updateProduct: (
    productId: number,
    product: UpdateProductRequest
  ) => Promise<Product>;
  deleteProduct: (productId: number) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  isLoading: false,
  isValid: false,
  categoryId: undefined,
  searchTerm: "",
  setCategoryId: (categoryId: number | undefined) => set({ categoryId }),
  setSearchTerm: (searchTerm: string) => set({ searchTerm }),
  fetchProducts: async () => {
    set({ isLoading: true });
    try {
      const search = get().searchTerm;
      const categoryId = get().categoryId?.toString() || "";
      const products = await getAllProducts(search, categoryId);
      set({ products });
    } catch (err) {
      console.error("Failed to fetch products", err);
    } finally {
      set({ isLoading: false });
    }
  },
  createNewProduct: async (product: CreateProductRequest) => {
    try {
      const newProduct = await createProduct(product);
      set((state) => ({ products: [...state.products, newProduct] }));
      toast.success("Product added");
      await get().fetchProducts();
      return newProduct;
    } catch (error) {
      console.error("Failed to create product", error);
      throw error;
    }
  },
  updateProduct: async (productId: number, product: UpdateProductRequest) => {
    try {
      const updatedProduct = await updateProductDetails(productId, product);
      set((state) => ({
        products: state.products.map((p) =>
          p.id === productId ? updatedProduct : p
        ),
      }));
      toast.success("Product updated");
      await get().fetchProducts();
      return updatedProduct;
    } catch (error) {
      console.error("Failed to update product", error);
      throw error;
    }
  },
  deleteProduct: async (productId: number) => {
    try {
      await removeProduct(productId);
      set((state) => ({
        products: state.products.filter((p) => p.id !== productId),
      }));
      toast.success("Product deleted");
      await get().fetchProducts();
    } catch (error) {
      console.error("Failed to delete product", error);
      throw error;
    }
  },
}));
