type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json => typeof value === "object" && value !== null && !Array.isArray(value);

export const withFallback = <T>(fallback: T, translation: unknown): T => {
  if (!isObject(fallback) || !isObject(translation)) return (translation ?? fallback) as T;
  return Object.fromEntries(Object.entries(fallback).map(([key, value]) => [key, withFallback(value, translation[key])])) as T;
};

export const loadOptional = async (load: () => Promise<{ default: unknown }>) => {
  try {
    return (await load()).default;
  } catch (error) {
    if ((error as { code?: string }).code === "MODULE_NOT_FOUND") return undefined;
    throw error;
  }
};
