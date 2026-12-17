export type CatalogNavKey = "exams";

export const modeNavItems = [
  { key: "exam", label: "TOPIK Exam", href: "/" },
] as const;

export type CatalogMode = (typeof modeNavItems)[number]["key"];

export function getCatalogMode(active: CatalogNavKey): CatalogMode {
  void active;
  return "exam";
}

export function getCatalogHeaderHeroClass(active: CatalogNavKey, compact: boolean) {
  return [
    "catalog-header-hero",
    active === "exams" ? "is-composed" : "",
    compact ? "is-compact" : "",
  ].filter(Boolean).join(" ");
}
