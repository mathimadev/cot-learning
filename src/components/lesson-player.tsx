"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { DemoLesson } from "@/lib/demo-data";
import { categoryGradient } from "@/lib/catalog-categories";

const STORAGE_KEY = "cot-progress-v1";

type LocalMap = Record<
  string,
  { progress: number; position: number; completed: boolean; updatedAt: string }
>;

function readLocal(): LocalMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LocalMap) : {};
  } catch {
    return {};
  }
}

function writeLocal(lessonId: string, data: LocalMap[string]) {
  const map = readLocal();
  map[lessonId] = data;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

type Props = {
  courseId: string;
  courseSlug: string;
  courseTitle: string;
  moduleTitle: string;
  lesson: DemoLesson;
  nextHref: string | null;
  resumeHint?: { position: number; progress: number } | null;
  category?: string;
};

export function LessonPlayer({
  courseId,
  courseSlug,
  courseTitle,
  moduleTitle,
  lesson,
  nextHref,
  resumeHint,
  category = "",
}: Props) {
  const tint = categoryGradient(category);
  const catStyle = {
    "--cat-from": tint.from,
    "--cat-to": tint.to,
  } as CSSProperties;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(resumeHint?.progress ?? 0);
  const [position, setPosition] = useState(resumeHint?.position ?? 0);
  const [completed, setCompleted] = useState(
    (resumeHint?.progress ?? 0) >= 0.9,
  );
  const [seekReady, setSeekReady] = useState(false);
  const [diplomaNotice, setDiplomaNotice] = useState<string | null>(null);
  const lastFlush = useRef(0);

  const flush = useCallback(
    async (prog: number, pos: number, done: boolean) => {
      const payload = {
        progress: prog,
        position: pos,
        completed: done,
        updatedAt: new Date().toISOString(),
      };
      writeLocal(lesson.id, payload);
      try {
        const res = await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lessonId: lesson.id,
            courseId,
            progress: prog,
            position: pos,
            completed: done,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as {
            diploma?: { verificationCode: string; courseTitle: string } | null;
          };
          if (data.diploma?.verificationCode) {
            setDiplomaNotice(data.diploma.courseTitle);
          }
        }
      } catch {
        // offline / demo — localStorage is enough
      }
    },
    [courseId, lesson.id],
  );

  useEffect(() => {
    let cancelled = false;
    const local = readLocal()[lesson.id];
    fetch(`/api/progress?lessonId=${encodeURIComponent(lesson.id)}`)
      .then((r) => r.json())
      .then(
        (data: {
          record?: {
            position: number;
            progress: number;
            completed: boolean;
          } | null;
        }) => {
          if (cancelled) return;
          const rec = data.record;
          const pos = Math.max(
            local?.position ?? 0,
            rec?.position ?? 0,
            resumeHint?.position ?? 0,
          );
          const prog = Math.max(
            local?.progress ?? 0,
            rec?.progress ?? 0,
            resumeHint?.progress ?? 0,
          );
          setPosition(pos);
          setProgress(prog);
          setCompleted(
            Boolean(local?.completed) ||
              Boolean(rec?.completed) ||
              prog >= 0.9,
          );
        },
      )
      .catch(() => {
        if (cancelled || !local) return;
        setPosition((p) => Math.max(p, local.position));
        setProgress((p) => Math.max(p, local.progress));
        if (local.completed) setCompleted(true);
      })
      .finally(() => {
        if (!cancelled) setSeekReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [lesson.id, resumeHint?.position, resumeHint?.progress]);

  useEffect(() => {
    if (!seekReady || !videoRef.current) return;
    const v = videoRef.current;
    if (position <= 1 || !Number.isFinite(position)) return;
    const apply = () => {
      if (Math.abs(v.currentTime - position) > 1) {
        v.currentTime = position;
      }
    };
    if (v.readyState >= 1) apply();
    else v.addEventListener("loadedmetadata", apply, { once: true });
  }, [seekReady, position, lesson.id]);

  function onTimeUpdate() {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pos = v.currentTime;
    const prog = Math.min(1, pos / v.duration);
    setPosition(pos);
    setProgress((p) => Math.max(p, prog));
    const now = Date.now();
    if (now - lastFlush.current > 8000) {
      lastFlush.current = now;
      void flush(Math.max(progress, prog), pos, completed || prog >= 0.9);
    }
  }

  function onPause() {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const prog = Math.min(1, v.currentTime / v.duration);
    void flush(
      Math.max(progress, prog),
      v.currentTime,
      completed || prog >= 0.9,
    );
  }

  function onEnded() {
    setProgress(1);
    setCompleted(true);
    void flush(1, lesson.durationSec, true);
  }

  const pct = Math.round(progress * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav className="mb-4 text-sm text-[var(--muted)]">
        <Link href={`/catalog/${courseSlug}`} className="hover:text-[var(--ink)]">
          {courseTitle}
        </Link>
        <span className="mx-2">/</span>
        <span>{moduleTitle}</span>
      </nav>

      <h1 className="font-[family-name:var(--font-body)] text-3xl tracking-tight text-[var(--ink)]">
        {lesson.title}
      </h1>
      <p className="mt-2 text-[var(--muted)]">{lesson.summary}</p>

      <div className="mt-6 overflow-hidden rounded-md bg-black shadow-sm">
        <video
          ref={videoRef}
          className="aspect-video w-full"
          controls
          playsInline
          preload="metadata"
          src={lesson.videoUrl}
          onTimeUpdate={onTimeUpdate}
          onPause={onPause}
          onEnded={onEnded}
        />
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-[var(--muted)]">Progreso de la lección</span>
          <span className="font-medium text-[var(--ink)]">
            {pct}%{completed ? " · completada" : ""}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[var(--border)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-[var(--muted)]">
          Posición de reanudación: {Math.floor(position)}s · se guarda en
          localStorage y en{" "}
          <code className="text-[var(--ink)]">/api/progress</code>
        </p>
      </div>

      {diplomaNotice ? (
        <p
          className="mt-6 rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--ink)]"
          role="status"
        >
          Diploma emitido para «{diplomaNotice}».{" "}
          <Link href="/diplomas" className="font-semibold text-[var(--accent)] hover:underline">
            Ver mis diplomas
          </Link>
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href={`/catalog/${courseSlug}`}
          className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
        >
          Temario
        </Link>
        {nextHref ? (
          <Link
            href={nextHref}
            className="btn-cat rounded-md px-4 py-2 text-sm font-semibold text-white"
            style={catStyle}
          >
            Siguiente lección
          </Link>
        ) : (
          <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--muted)]">
            Fin del curso (demo)
          </span>
        )}
      </div>
    </div>
  );
}
