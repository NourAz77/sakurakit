"use client";

import { useEffect } from "react";
import { usePreferencesStore } from "@/lib/stores/preferences";

const StoreHydrator = () => {
  useEffect(() => {
    usePreferencesStore.persist.rehydrate();
  }, []);

  return null;
};

export default StoreHydrator;
