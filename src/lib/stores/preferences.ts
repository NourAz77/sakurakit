"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { SITE_KEY } from "@/lib/site";

type PreferencesState = {
  dismissed: string[];
  dismiss: (id: string) => void;
  reset: () => void;
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      dismissed: [],
      dismiss: (id) => set((state) => ({ dismissed: state.dismissed.includes(id) ? state.dismissed : [...state.dismissed, id] })),
      reset: () => set({ dismissed: [] }),
    }),
    {
      name: `${SITE_KEY}-preferences`,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
