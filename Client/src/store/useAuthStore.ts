import { create } from "zustand";
import type { User } from "../types/user.types";
import { authAxiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

interface useAuthStoreType {
  authUser: User | null;
  isLoggingIn: boolean;
  isCheckingAuth: boolean;
  checkAuth: () => Promise<void>;
  login: (data: { username: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<useAuthStoreType>((set) => ({
  authUser: null,
  isLoggingIn: false,
  isCheckingAuth: false,

  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
        const token = localStorage.getItem("access_token");
      if (!token) {
        set({ authUser: null, isCheckingAuth: false });
        return;
      }
      const res = await authAxiosInstance.get("/auth/validate", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
      const { id, username } = res.data;
      set({ authUser: { id, username }, isCheckingAuth: false });
    } catch (error) {
      console.error("Error checking auth:", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  login: async ({
    username,
    password,
  }: {
    username: string;
    password: string;
  }) => {
    set({ isLoggingIn: true });
    try {
      const res = await authAxiosInstance.post("/auth/login", {
        username,
        password,
      });
      const { id, username: name, token } = res.data;

      localStorage.setItem("access_token", token);

      set({
        authUser: { id, username: name },
        isLoggingIn: false,
      });
      toast.success("Logged in successfully");
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error("Error logging in:", error);
        toast.error(error.response?.data?.message || "Error logging in");
      } else {
        console.error("Unexpected error:", error);
        toast.error("An unexpected error occurred while logging in");
      }
    } finally {
      set({ isLoggingIn: false });
    }
  },
  logout: async () => {
    set({ isLoggingIn: true });
    try {
      localStorage.removeItem("access_token");
      set({ authUser: null, isLoggingIn: false });
    } catch (error) {
      console.error("Logout failed", error);
      set({ isLoggingIn: false });
    }
  },
}));
