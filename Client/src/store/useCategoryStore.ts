import { create } from "zustand";
import type { Category } from "../types/category.types";
import { getAllCategories } from "../api/category.api";


interface CategoryStore {
  categories: Category[];
  isLoading: boolean;
  fetchCategories: () => Promise<void>;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: [],
  isLoading: false,
  fetchCategories: async () => {
    set({ isLoading: true });
    try {
      const categories = await getAllCategories();
      set({ categories });
    } catch (error) {
      console.error("Failed to fetch categories", error);
    } finally {
      set({ isLoading: false });
    }
  },
}));