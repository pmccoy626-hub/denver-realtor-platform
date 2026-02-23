import { Post } from "@/types/post";

export const posts: Post[] = [
  {
    slug: "first-time-homebuyer-denver-guide",
    title: "First-Time Homebuyer Guide for Denver in 2026",
    excerpt:
      "A practical playbook for budgeting, financing, and finding the right neighborhood for your first Denver home.",
    body: [
      "Buying your first home in Denver can feel fast-moving, but having a clear process makes the search manageable.",
      "Start with a monthly payment target, then work backwards to estimate your price range and down payment plan.",
      "Before touring, get pre-approved so you can move quickly on homes that match your priorities.",
      "As you compare neighborhoods, focus on commute patterns, school boundaries, and local amenities that support your day-to-day lifestyle."
    ],
    publishedAt: "2026-01-15",
    category: "Buying",
    tags: ["first-time buyer", "denver real estate", "mortgage"],
    relatedSlugs: ["wash-park-neighborhood-overview", "city-park-neighborhood-overview"],
    coverImage: "/images/denver-homebuyer.svg"
  },
  {
    slug: "wash-park-neighborhood-overview",
    title: "Washington Park Neighborhood Overview",
    excerpt:
      "An overview of Washington Park housing styles, buyer profile, and what to expect in this high-demand Denver area.",
    body: [
      "Washington Park offers a blend of classic Denver character and modern redevelopment, attracting buyers seeking walkability and green space.",
      "The neighborhood is known for restored bungalows, newer infill homes, and strong long-term demand.",
      "Inventory can move quickly in peak seasons, so clear criteria and quick decision-making are important.",
      "If lifestyle fit is your top priority, map your favorite blocks and daily routes before making an offer."
    ],
    publishedAt: "2026-01-29",
    category: "Neighborhoods",
    tags: ["wash park", "denver neighborhoods", "home values"],
    relatedSlugs: ["first-time-homebuyer-denver-guide", "city-park-neighborhood-overview"],
    coverImage: "/images/wash-park.svg"
  },
  {
    slug: "city-park-neighborhood-overview",
    title: "City Park Neighborhood Overview",
    excerpt:
      "What buyers and sellers should know about City Park: housing stock, demand patterns, and local quality-of-life factors.",
    body: [
      "City Park combines historic homes with a convenient central location, making it attractive to both owner-occupants and move-up buyers.",
      "Proximity to the park and cultural institutions often influences block-by-block pricing differences.",
      "Sellers who prepare the home and position it well for spring inventory windows can benefit from strong interest.",
      "Buyers should track list-to-sale trends for specific micro-areas, since broad city averages can hide local shifts."
    ],
    publishedAt: "2026-02-10",
    category: "Neighborhoods",
    tags: ["city park", "denver housing market", "real estate trends"],
    relatedSlugs: ["wash-park-neighborhood-overview", "denver-market-update-2026-02"],
    coverImage: "/images/city-park.svg"
  }
];
