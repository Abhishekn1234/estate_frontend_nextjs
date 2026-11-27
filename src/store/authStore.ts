import { create } from "zustand";
import type { User } from "@/types/auth";

type AuthState = {
  accessToken: string | null;
  user: User | null;
  isReady: boolean;
  setAuth: (accessToken: string, user?: User | null) => void;
  setUser: (user: User) => void;
  setReady: () => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  isReady: false,
  setAuth: (accessToken, user) => set((state) => ({
    accessToken,
    user: user === undefined ? state.user : user,
    isReady: true,
  })),
  setUser: (user) => set({ user }),
  setReady: () => set({ isReady: true }),
  clearAuth: () => set({ accessToken: null, user: null, isReady: true }),
}));
