import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Big display headings: keep hyphenated words like "M-Pesa" on one line by
// adding an invisible word joiner (U+2060) after each hyphen.
export function noBreakHyphens(text: string) {
  return text.replace(/-/g, "-\u2060");
}
