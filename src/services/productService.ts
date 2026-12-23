import { perfumes } from '@/data/perfumes';
import type { Perfume } from '@/types';

export function getAllPerfumes(): Perfume[] {
  return perfumes;
}

export function getPerfumeBySlug(slug: string): Perfume | undefined {
  return perfumes.find((perfume) => perfume.slug === slug);
}
