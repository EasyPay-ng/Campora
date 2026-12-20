export type ListingPurpose = "Buy" | "Rent";

export type Property = {
  id: string;
  title: string;
  purpose: ListingPurpose;
  type: "Apartment" | "Duplex" | "Bungalow" | "Terrace" | "Land";
  price: number;
  priceLabel?: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  location: string;
  image: string;
  featured?: boolean;
  verified?: boolean;
  posted: string;
  description: string;
  features: string[];
};
