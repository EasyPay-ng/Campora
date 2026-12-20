import { propertyImageBase64 } from "@/lib/property-images";
import type { Property } from "@/lib/types";

const imagery = {
  sage: propertyImageBase64({ sky: "#cce8e7", skyEnd: "#edf3df", wall: "#f6f0e6", roof: "#284c44", lawn: "#87ad76", accent: "#37694d" }, "Contemporary home in Abuja"),
  clay: propertyImageBase64({ sky: "#e3d5bd", skyEnd: "#fff4df", wall: "#e8d6c0", roof: "#914e3c", lawn: "#859d63", accent: "#596e3e" }, "Family home with a warm exterior"),
  blue: propertyImageBase64({ sky: "#bcd4e7", skyEnd: "#e7f2ec", wall: "#f1f4f1", roof: "#395f72", lawn: "#7ca77a", accent: "#315e4e" }, "Modern duplex with a garden"),
  gold: propertyImageBase64({ sky: "#ead9ae", skyEnd: "#f7eee0", wall: "#efe3cc", roof: "#705545", lawn: "#92ad6e", accent: "#57744a" }, "Quiet estate bungalow"),
  lilac: propertyImageBase64({ sky: "#cfd1e1", skyEnd: "#f4e8df", wall: "#f0e6e3", roof: "#6b5266", lawn: "#88a76d", accent: "#4e765a" }, "Elegant family terrace"),
  sand: propertyImageBase64({ sky: "#d9d0a7", skyEnd: "#f6ebd0", wall: "#f5ead6", roof: "#746044", lawn: "#9bab68", accent: "#516d48" }, "Detached home in a peaceful estate"),
};

export const listings: Property[] = [
  {
    id: "aurelia-terrace", title: "Aurelia 4-Bed Terrace", purpose: "Buy", type: "Terrace", price: 185_000_000,
    bedrooms: 4, bathrooms: 4, area: "310 sqm", location: "Jabi, Abuja", image: imagery.sage, featured: true, verified: true, posted: "Today",
    description: "A calm, light-filled terrace in a secure Jabi estate. Designed for easy family living with generous entertaining spaces and private parking.",
    features: ["24-hour security", "En-suite bedrooms", "Bq included", "Fitted kitchen"],
  },
  {
    id: "maple-court", title: "Maple Court Apartment", purpose: "Rent", type: "Apartment", price: 6_500_000, priceLabel: "/ year",
    bedrooms: 3, bathrooms: 3, area: "178 sqm", location: "Wuse 2, Abuja", image: imagery.clay, verified: true, posted: "Yesterday",
    description: "A welcoming three-bedroom apartment close to the best of Wuse 2, with a bright living room and practical modern finishes.",
    features: ["Serviced estate", "Elevator", "Power backup", "Parking"],
  },
  {
    id: "evergreen-duplex", title: "Evergreen Detached Duplex", purpose: "Buy", type: "Duplex", price: 320_000_000,
    bedrooms: 5, bathrooms: 6, area: "580 sqm", location: "Maitama, Abuja", image: imagery.blue, featured: true, verified: true, posted: "2 days ago",
    description: "A carefully finished detached residence with room to host, work and unwind in one of Abuja's most established neighbourhoods.",
    features: ["Swimming pool", "Smart security", "Two living rooms", "Boys' quarters"],
  },
  {
    id: "copperfield", title: "Copperfield Bungalow", purpose: "Buy", type: "Bungalow", price: 72_000_000,
    bedrooms: 3, bathrooms: 3, area: "220 sqm", location: "Gwagwalada, FCT", image: imagery.gold, posted: "3 days ago",
    description: "A well-proportioned home in Gwagwalada that brings comfort and an accessible location together for first-time buyers or young families.",
    features: ["Fenced compound", "Water supply", "Tiled floors", "Title documents"],
  },
  {
    id: "cedar-residence", title: "Cedar Residence", purpose: "Rent", type: "Duplex", price: 12_000_000, priceLabel: "/ year",
    bedrooms: 4, bathrooms: 5, area: "410 sqm", location: "Katampe Extension, Abuja", image: imagery.lilac, verified: true, posted: "4 days ago",
    description: "A contemporary duplex on a serene street, balancing polished interiors, a functional kitchen and accessible city connections.",
    features: ["Private garden", "Security post", "Water heater", "Ample parking"],
  },
  {
    id: "olive-garden", title: "Olive Garden Family Home", purpose: "Buy", type: "Duplex", price: 145_000_000,
    bedrooms: 4, bathrooms: 5, area: "390 sqm", location: "Lugbe, Abuja", image: imagery.sand, posted: "1 week ago",
    description: "A modern home in a family-focused Lugbe community, with open plan spaces and a landscaped outdoor area.",
    features: ["Gated estate", "Prepaid meter", "Balconies", "Study room"],
  },
];

export const formatNaira = (value: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(value);
