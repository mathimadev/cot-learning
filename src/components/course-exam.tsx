"use client";

import Link from "next/link";
import { useMemo, useState, type CSSProperties, type FormEvent } from "react";
import type { CourseExam, WineTheme } from "@/lib/wine-types";
import { categoryGradient } from "@/lib/catalog-categories";

type Props = {
  exam: CourseExam;
  courseSlug: string;
  courseTitle: string;
  theme: WineTheme;
  lessonsDone: boolean;
  alreadyPassed: boolean;
  priorScore: number | null;
  category?: string;
};

type SubmitResult = {
  scorePct: number;
  passed: boolean;
  correctCount: number;
  total: number;
  diploma?: {
    verificationCode: string;
    courseTitle: string;
  } | null;
};

export function CourseExamPlayer({
  exam,
  courseSlug,
  courseTitle,
  theme,
  lessonsDone,
  alreadyPassed,
  priorScore,
  category = "",
}: Props) {
  const tint = categoryGradient(category);
  const catStyle = {
    "--cat-from": tint.from,
    "--cat-to": tint.to,
  } as CSSProperties;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const answered = useMemo(
    () => exam.questions.every((q) => answers[q.id] !== undefined),
    [answers, exam.questions],
  );

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!answered || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/exam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId: exam.courseId,
          answers,
        }),
      });
      const data = (await res.json()) as SubmitResult & { error?: string };
      if (!res.ok) {
        setError(data.error ?? "No se pudo enviar el examen");
        return;
      }
      setResult(data);
    } catch {
      setError("Error de red al enviar el examen");
    } finally {
      setSubmitting(false);
    }
  }

  const showPass =
    result?.passed || alreadyPassed || (result == null && alreadyPassed);

  return (
    <div className={`wine-shell theme-${theme}`} style={catStyle}>
      <div className="wine-shell-inner wine-exam">
        <nav className="wine-crumb">
          <Link href={`/catalog/${courseSlug}`}>{courseTitle}</Link>
          <span>/</span>
          <span>Examen</span>
        </nav>

        <header className="wine-hero">
          <p className="wine-hero-label">Evaluación final</p>
          <h1>{exam.title}</h1>
          <p className="wine-hero-sum">
            Necesitas {exam.passPct}% o más para aprobar y desbloquear el diploma.
            {priorScore != null ? ` Mejor puntuación previa: ${priorScore}%.` : ""}
          </p>
        </header>

        {!lessonsDone ? (
          <aside className="wine-callout">
            <p className="wine-callout-title">Lecciones pendientes</p>
            <p>
              Completa todas las lecciones del curso antes de presentar el examen.
            </p>
            <Link href={`/catalog/${courseSlug}`} className="wine-btn primary" style={{ marginTop: "1rem", display: "inline-flex" }}>
              Volver al temario
            </Link>
          </aside>
        ) : null}

        {showPass && !result ? (
          <aside className="wine-callout wine-callout-ok">
            <p className="wine-callout-title">Ya aprobaste este examen</p>
            <p>
              Puedes repetirlo para mejorar tu puntuación. Tu diploma está en{" "}
              <Link href="/diplomas">Mis diplomas</Link>.
            </p>
          </aside>
        ) : null}

        {result ? (
          <div className={`wine-exam-result ${result.passed ? "is-pass" : "is-fail"}`}>
            <p className="wine-exam-score">{result.scorePct}%</p>
            <p>
              {result.correctCount} de {result.total} correctas.{" "}
              {result.passed
                ? "¡Aprobado! Diploma desbloqueado."
                : `No alcanzaste el ${exam.passPct}%. Inténtalo de nuevo.`}
            </p>
            {result.diploma ? (
              <p>
                Código: <strong>{result.diploma.verificationCode}</strong> ·{" "}
                <Link href="/diplomas">Ver diploma</Link>
              </p>
            ) : result.passed ? (
              <p>
                Si iniciaste sesión, el diploma aparece en{" "}
                <Link href="/diplomas">Mis diplomas</Link>.
              </p>
            ) : null}
            <div className="wine-controls" style={{ marginTop: "1.5rem" }}>
              <button
                type="button"
                className="wine-btn ghost"
                onClick={() => {
                  setResult(null);
                  setAnswers({});
                }}
              >
                Reintentar
              </button>
              <Link href="/diplomas" className="wine-btn primary">
                Mis diplomas
              </Link>
            </div>
          </div>
        ) : null}

        {lessonsDone && !result ? (
          <form className="wine-exam-form" onSubmit={(e) => void onSubmit(e)}>
            {exam.questions.map((q, qi) => (
              <fieldset key={q.id} className="wine-q">
                <legend>
                  {qi + 1}. {q.prompt}
                </legend>
                <div className="wine-choices">
                  {q.choices.map((choice, ci) => (
                    <label key={choice} className="wine-choice">
                      <input
                        type="radio"
                        name={q.id}
                        value={ci}
                        checked={answers[q.id] === ci}
                        onChange={() =>
                          setAnswers((a) => ({ ...a, [q.id]: ci }))
                        }
                      />
                      <span>{choice}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}

            {error ? (
              <p className="wine-exam-error" role="alert">
                {error}
              </p>
            ) : null}

            <div className="wine-controls">
              <Link href={`/catalog/${courseSlug}`} className="wine-btn ghost">
                Temario
              </Link>
              <button
                type="submit"
                className="wine-btn primary"
                disabled={!answered || submitting}
              >
                {submitting ? "Enviando…" : "Enviar examen"}
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
}
