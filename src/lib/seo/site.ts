export const siteConfig = {
  siteName: "Denver Realtor Insights",
  baseUrl: "https://example.com",
  defaultTitle: "Denver Realtor Insights | Blog, Neighborhoods, Market Updates",
  defaultDescription:
    "SEO-ready Denver real estate content platform with neighborhood hubs, blog posts, and monthly market updates."
};

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, siteConfig.baseUrl).toString();
}
