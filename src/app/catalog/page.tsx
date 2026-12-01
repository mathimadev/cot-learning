import { redirect } from "next/navigation";

export const metadata = {
  title: "Catálogo",
};

/** Catalog is a home-page section — keep course detail routes under /catalog/[slug]. */
export default function CatalogPage() {
  redirect("/#catalog");
}
