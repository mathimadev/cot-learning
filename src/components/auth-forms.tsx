"use client";

import { useActionState } from "react";
import {
  loginUser,
  registerUser,
  type AuthFormState,
} from "@/app/login/actions";

const initial: AuthFormState = { ok: false };

const fieldClass =
  "mt-1 w-full rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]";

const labelClass = "block text-sm font-medium text-[var(--ink)]";

const buttonClass =
  "mt-4 w-full rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60";

type AuthFormProps = {
  nextPath?: string;
};

export function RegisterForm({ nextPath = "/learning" }: AuthFormProps) {
  const [state, action, pending] = useActionState(registerUser, initial);

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="next" value={nextPath} />
      <div>
        <label htmlFor="reg-name" className={labelClass}>
          Nombre
        </label>
        <input
          id="reg-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="reg-email" className={labelClass}>
          Correo
        </label>
        <input
          id="reg-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="reg-password" className={labelClass}>
          Contraseña
        </label>
        <input
          id="reg-password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          maxLength={128}
          className={fieldClass}
        />
      </div>
      {state.error ? (
        <p className="text-sm text-red-700" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Creando cuenta…" : "Crear cuenta"}
      </button>
    </form>
  );
}

export function LoginForm({ nextPath = "/learning" }: AuthFormProps) {
  const [state, action, pending] = useActionState(loginUser, initial);

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="next" value={nextPath} />
      <div>
        <label htmlFor="login-email" className={labelClass}>
          Correo
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="login-password" className={labelClass}>
          Contraseña
        </label>
        <input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          maxLength={128}
          className={fieldClass}
        />
      </div>
      {state.error ? (
        <p className="text-sm text-red-700" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
