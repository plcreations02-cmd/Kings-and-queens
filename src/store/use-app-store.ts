import { create } from "zustand";

export interface AppState {
  isReady: boolean;
  setReady: (ready: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isReady: true,
  setReady: (isReady) => set({ isReady }),
}));
