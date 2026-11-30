"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  active: boolean;
};

export function MockSessionControls({ active }: Props) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function enable() {
    setPending(true);
    await fetch("/api/mock-session", { method: "POST" });
    setPending(false);
    router.refresh();
  }

  async function disable() {
    setPending(true);
    await fetch("/api/mock-session", { method: "DELETE" });
    setPending(false);
    router.refresh();
  }

  if (active) {
    return (
      <button
        type="button"
        disabled={pending}
        onClick={disable}
        className="hover:text-[var(--ink)] transition-colors disabled:opacity-50"
      >
        Salir demo
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={enable}
      className="hover:text-[var(--ink)] transition-colors disabled:opacity-50"
    >
      Sesión demo
    </button>
  );
}
