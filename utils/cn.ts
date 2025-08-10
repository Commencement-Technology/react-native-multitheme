import clsx, { type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to conditionally join and merge tailwind class names
 * Combines the functionality of clsx and tailwind-merge
 *
 * @param inputs - Class names, objects, or arrays of class names to merge
 * @returns Merged tailwind class string
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
