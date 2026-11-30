"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useTransition } from "react";
import { logoutUser } from "@/app/login/actions";

type Props = {
  signedIn: boolean;
  name?: string | null;
  showAdmin?: boolean;
};

export function AvatarMenu({ signedIn, name, showAdmin }: Props) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const initial = (name?.trim()?.[0] ?? "U").toUpperCase();

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!signedIn) {
    return (
      <Link
        href="/login"
        className="rounded-md bg-[var(--play)] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[var(--play-hover)] transition-colors"
      >
        Entrar
      </Link>
    );
  }

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className="avatar-btn"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        title={name ?? "Cuenta"}
      >
        {initial}
      </button>
      {open ? (
        <div id={panelId} role="menu" className="menu-panel">
          <p className="px-3 py-2 text-xs text-[var(--muted)] truncate">
            {name ?? "Cuenta"}
          </p>
          <div className="menu-sep" />
          <Link href="/cuenta" role="menuitem" onClick={() => setOpen(false)}>
            Perfil
          </Link>
          <Link
            href="/cuenta/datos"
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            Editar datos
          </Link>
          <Link
            href="/cuenta/membresia"
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            Membresía
          </Link>
          <Link href="/diplomas" role="menuitem" onClick={() => setOpen(false)}>
            Diplomas
          </Link>
          {showAdmin ? (
            <Link href="/admin" role="menuitem" onClick={() => setOpen(false)}>
              Backoffice
            </Link>
          ) : null}
          <div className="menu-sep" />
          <button
            type="button"
            role="menuitem"
            disabled={pending}
            onClick={() => startTransition(() => logoutUser())}
          >
            {pending ? "Saliendo…" : "Cerrar sesión"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
