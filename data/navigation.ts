export const mainNavLinks = [
  { label: "Discover", href: "/discover" },
  { label: "Elixa Index", href: "/index" },
  { label: "Fragrances", href: "/fragrances" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
] as const;

export const footerNavLinks = {
  explore: mainNavLinks,
  account: [
    { label: "Sign In", href: "/sign-in" },
    { label: "Create Account", href: "/sign-up" },
  ],
  information: [
    { label: "About Elixa", href: "/about" },
    { label: "How Elixa Works", href: "/how-it-works" },
  ],
} as const;

export const accordTags = [
  "AMBER",
  "ROSE",
  "OUD",
  "VETIVER",
  "VANILLA",
  "INCENSE",
  "MUSK",
] as const;

export const seasons = ["SPRING", "SUMMER", "AUTUMN", "WINTER"] as const;
export const weatherOptions = ["HOT", "WARM", "MILD", "COOL", "COLD"] as const;
export const timeOptions = ["DAY", "EVENING", "NIGHT"] as const;
