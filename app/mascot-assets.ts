export type MascotAsset = {
  src: `/mascots/${string}.${"webp" | "png"}`;
  alt: string;
  width: number;
  height: number;
};

export const mascotAssets = {
  logo: { src: "/mascots/logo.webp", alt: "TOPIK cùng linh vật", width: 334, height: 123 },
  hero: { src: "/mascots/hero-v2.webp", alt: "Linh vật TOPIK cổ vũ người học", width: 831, height: 468 },
} satisfies Record<string, MascotAsset>;

export function getCatalogHeroAsset() {
  return mascotAssets.hero;
}
