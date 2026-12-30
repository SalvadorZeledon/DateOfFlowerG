import { twMerge } from 'tailwind-merge';

/** Joins class names and resolves conflicting Tailwind utilities (last one wins). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(' '));
}
