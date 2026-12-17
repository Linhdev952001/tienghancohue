function configuredSiteUrl() {
  const fallback = process.env.NODE_ENV === "production" ? "https://tienghancohue.vercel.app" : "http://localhost:3000";
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim() || fallback;
  try {
    const url = new URL(value);
    if (!/^https?:$/.test(url.protocol)) return fallback;
    return url.toString().replace(/\/+$/, "");
  } catch {
    return fallback;
  }
}

export const siteUrl = configuredSiteUrl();
export const siteName = "TOPIK";
export const defaultTitle = "Luyện thi TOPIK miễn phí — Đề thi I · II 기출문제";
export const defaultDescription = "Chọn cấp độ, chọn đề TOPIK và luyện nghe, đọc với giải thích tiếng Việt.";
export const defaultKeywords = ["luyện thi TOPIK", "đề thi TOPIK", "TOPIK I", "TOPIK II", "TOPIK 듣기", "TOPIK 읽기", "기출문제"];
export const ogImage = { url: "/brand/mascot-v2-512x512.png", width: 512, height: 512, alt: "Linh vật TOPIK cổ vũ luyện đề thi năng lực tiếng Hàn" };

type ChangeFrequency = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
export const publicRoutes: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/topik/levels", changeFrequency: "weekly", priority: 0.9 },
  { path: "/topik", changeFrequency: "weekly", priority: 0.9 },
];
export const robotsDisallow = ["/api/", "/start", "/result", "/review", "/reading/", "/listening/"];

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${suffix === "/" ? "/" : suffix}`;
}

export function buildSitemapEntries() {
  return publicRoutes.map((route) => ({ url: absoluteUrl(route.path), changeFrequency: route.changeFrequency, priority: route.priority }));
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    alternateName: ["Luyện thi TOPIK", "TOPIK 기출문제"],
    url: siteUrl,
    inLanguage: ["vi", "ko"],
    description: defaultDescription,
    image: absoluteUrl(ogImage.url),
  };
}
