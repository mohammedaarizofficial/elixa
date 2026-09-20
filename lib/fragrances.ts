import { topPerformers } from "@/data/fragrances";
import type { Fragrance } from "@/types";

export function getTopPerformers(): Fragrance[] {
  return topPerformers;
}
