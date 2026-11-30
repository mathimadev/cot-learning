"use client";

import { useTransition } from "react";
import { logoutUser } from "@/app/login/actions";

type Props = {
  signedIn: boolean;
};

export function AuthControls({ signedIn }: Props) {
  const [pending, startTransition] = useTransition();

  if (!signedIn) return null;

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => logoutUser())}
      className="hover:text-[var(--ink)] transition-colors disabled:opacity-50"
    >
      {pending ? "Saliendo…" : "Salir"}
    </button>
  );
}
