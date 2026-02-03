import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface GlobalState {
  isProgress: boolean;
  setIsProgress: (state: boolean) => void;
}

export const useGlobalState = create<GlobalState>()(
  immer((set) => ({
    isProgress: false,
    setIsProgress: (isProgress) => set({ isProgress }),
  }))
);
