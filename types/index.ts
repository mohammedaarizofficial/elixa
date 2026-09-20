export interface Fragrance {
  id: string;
  name: string;
  brand: string;
  gender: string;
  concentration: string;
  score: number;
  rating: number;
  longevity: string;
  sillage: string;
  accords: string[];
}

export interface Review {
  id: string;
  userName: string;
  fragranceName: string;
  rating: number;
  text: string;
  context: string;
  relativeDate: string;
}

export type Accord =
  | "AMBER"
  | "ROSE"
  | "OUD"
  | "VETIVER"
  | "VANILLA"
  | "INCENSE"
  | "MUSK";

export type Season = "SPRING" | "SUMMER" | "AUTUMN" | "WINTER";
export type Weather = "HOT" | "WARM" | "MILD" | "COOL" | "COLD";
export type TimeOfDay = "DAY" | "EVENING" | "NIGHT";
