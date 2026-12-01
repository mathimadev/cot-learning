import { redirect } from "next/navigation";

export const metadata = {
  title: "Mi lista",
};

/** Favoritos UI removed — keep route as redirect to Mi lista. */
export default function FavoritesPage() {
  redirect("/wishlist");
}
