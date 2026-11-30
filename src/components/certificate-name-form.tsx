"use client";

import { useActionState } from "react";
import {
  updateCertificateName,
  type CertificateNameState,
} from "@/app/diplomas/actions";

type Props = {
  initialName: string;
  editsUsed: number;
  maxEdits: number;
};

const initial: CertificateNameState = {};

export function CertificateNameForm({
  initialName,
  editsUsed,
  maxEdits,
}: Props) {
  const [state, action, pending] = useActionState(
    updateCertificateName,
    initial,
  );

  return (
    <form action={action} className="mt-4 max-w-md space-y-3">
      <label className="block text-sm text-[var(--ink)]">
        Nombre en el diploma
        <input
          name="certificateName"
          defaultValue={initialName}
          required
          minLength={2}
          maxLength={80}
          className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--ink)] outline-none focus:border-[var(--accent)]"
        />
      </label>
      <p className="text-xs text-[var(--muted)]">
        Los diplomas ya emitidos conservan el nombre con el que se generaron.
        Cambios restantes: {Math.max(0, maxEdits - editsUsed)}.
      </p>
      {state.error ? (
        <p className="text-sm text-red-700" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.ok ? (
        <p className="text-sm text-[var(--accent)]" role="status">
          Nombre guardado.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Guardando…" : "Guardar nombre"}
      </button>
    </form>
  );
}
