export const siteConfig = {
  siteName: "Denver Property Advisors",
  baseUrl: "https://denverpropertyadvisors.com",
  defaultTitle: "Denver Property Advisors | Data-Driven Real Estate Advisory",
  defaultDescription:
    "Strategic, data-backed real estate advisory for buyers, sellers, and investors across Denver's most competitive neighborhoods."
};

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, siteConfig.baseUrl).toString();
}
