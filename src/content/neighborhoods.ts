import { Neighborhood } from "@/types/neighborhood";

export const neighborhoods: Neighborhood[] = [
  {
    slug: "wash-park",
    name: "Washington Park",
    description:
      "Washington Park is a sought-after central Denver neighborhood known for mature trees, active outdoor lifestyle, and a mix of historic and newer homes.",
    highlights: ["Walkable parks and trails", "Strong resale demand", "Classic and modern housing mix"],
    medianPrice: "$1.05M",
    coverImage: "/images/wash-park.svg"
  },
  {
    slug: "city-park",
    name: "City Park",
    description:
      "City Park blends historic character with urban convenience, offering quick access to downtown and one of Denver's best-known public parks.",
    highlights: ["Historic architecture", "Central location", "Nearby museums and attractions"],
    medianPrice: "$890K",
    coverImage: "/images/city-park.svg"
  }
];
