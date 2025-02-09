import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function sortById<T extends { id: number }>(data: T[]): T[] {
  return data.sort((a, b) => a.id - b.id);
}

export function CaptialFirstLetter(word:string){
  const capitalized =
  word.charAt(0).toUpperCase() + word.slice(1)

  return capitalized;
}

export const formatDateTime = (isoDateString: string): string => {
  const date = new Date(isoDateString);

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
};