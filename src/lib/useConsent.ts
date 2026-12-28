"use client";

import { useSyncExternalStore } from "react";
import { type Consent, readConsent, subscribeConsent } from "./consent";

export const useConsent = (): Consent | null | undefined =>
  useSyncExternalStore(subscribeConsent, readConsent, () => undefined);
