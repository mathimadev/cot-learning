/**
 * Catalog category order, gradients, and cover image map for COT Learning.
 */

export const CATALOG_CATEGORY_ORDER = [
  "Enología",
  "Viticultura",
  "Destilados y espirituosos",
  "Mixología",
  "Servicio y hospitalidad",
] as const;

export type CatalogCategory = (typeof CATALOG_CATEGORY_ORDER)[number];

/** Category poster tint: circular overlay uses from → to. */
export const CATEGORY_GRADIENTS: Record<
  CatalogCategory,
  { from: string; to: string }
> = {
  Enología: { from: "#8B1E3F", to: "#3D0C1E" },
  Viticultura: { from: "#F5E6A8", to: "#C9A227" },
  "Destilados y espirituosos": { from: "#D9A441", to: "#7A4A1E" },
  Mixología: { from: "#E85D75", to: "#6A1B9A" },
  "Servicio y hospitalidad": { from: "#2E7D9A", to: "#0B3C49" },
};

export const FEATURED_COURSE_SLUG = "administracion-barras-ia";

/** Cover paths under /public for poster cards + hero. */
export const COURSE_COVER_SRC: Record<string, string> = {
  "espana-andalucia-vinos": "/courses/catalog-covers/espana-viticultura.jpg",
  "espana-rioja-ribera-priorat": "/courses/catalog-covers/enologia-rioja.png",
  "viticultura-de-precision":
    "/courses/catalog-covers/viticultura-precision.jpg",
  "diseno-de-maridaje": "/courses/catalog-covers/diseno-maridaje.png",
  "el-rol-del-sommelier": "/courses/catalog-covers/rol-sommelier.png",
  whisky: "/courses/catalog-covers/whisky.png",
  "ron-y-cachaca": "/courses/catalog-covers/ron-cachaca.png",
  "tequila-y-mezcal": "/courses/catalog-covers/tequila-mezcal.png",
  "fundamentos-de-mixologia":
    "/courses/catalog-covers/mixologia-fundamentos.jpg",
  "equilibrio-sensorial": "/courses/catalog-covers/equilibrio-sensorial.png",
  "cocteles-de-autor": "/courses/catalog-covers/cocteles-autor.png",
  "excelencia-en-el-servicio":
    "/courses/catalog-covers/excelencia-servicio.jpg",
  "comunicacion-y-quejas": "/courses/catalog-covers/comunicacion-quejas.png",
  "protocolos-de-servicio": "/courses/catalog-covers/protocolos.png",
  [FEATURED_COURSE_SLUG]: "/courses/catalog-covers/admin-barras-ia.jpg",
};

export function categoryGradient(category: string): { from: string; to: string } {
  if (category in CATEGORY_GRADIENTS) {
    return CATEGORY_GRADIENTS[category as CatalogCategory];
  }
  return { from: "#465362", to: "#011936" };
}

export function coverSrcForSlug(slug: string): string | null {
  return COURSE_COVER_SRC[slug] ?? null;
}
