import type { Fragrance } from "@/types";

export const topPerformers: Fragrance[] = [
  {
    id: "oud-satin-mood",
    name: "Oud Satin Mood",
    brand: "Maison Francis Kurkdjian",
    gender: "Unisex",
    concentration: "Eau de Parfum",
    score: 94,
    rating: 4.7,
    longevity: "10h+",
    sillage: "Radiant",
    accords: ["OUD", "ROSE", "VANILLA"],
  },
  {
    id: "musc-ravageur",
    name: "Musc Ravageur",
    brand: "Frédéric Malle",
    gender: "Unisex",
    concentration: "Eau de Parfum",
    score: 92,
    rating: 4.6,
    longevity: "8h+",
    sillage: "Moderate",
    accords: ["MUSK", "VANILLA", "AMBER"],
  },
  {
    id: "sycomore",
    name: "Sycomore",
    brand: "Chanel",
    gender: "Unisex",
    concentration: "Eau de Parfum",
    score: 91,
    rating: 4.5,
    longevity: "6h+",
    sillage: "Intimate",
    accords: ["VETIVER", "INCENSE", "MUSK"],
  },
];

export const indexExampleFragrance: Fragrance = topPerformers[0];
