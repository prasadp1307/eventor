import { create } from "zustand";
import { User } from "@/types";

interface AuthState {
  user: Omit<User, "password"> | null;
  isAuthenticated: boolean;
  setUser: (user: Omit<User, "password"> | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  logout: () => {
    set({ user: null, isAuthenticated: false });
    // Cleanup if needed
  },
}));
