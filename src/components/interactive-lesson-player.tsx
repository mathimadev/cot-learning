"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  startTransition,
  type CSSProperties,
} from "react";
import type { DemoLesson } from "@/lib/demo-data";
import type {
  InteractiveBlock,
  InteractiveLessonContent,
  SectionVisual,
  WineTheme,
} from "@/lib/wine-types";
import { WineIllustration } from "@/components/wine-illustrations";
import { ClassifyCards } from "@/components/wine-classify-cards";
import { CrianzaLadder } from "@/components/wine-crianza-ladder";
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

function resumeFromLocal(
  lessonId: string,
  sectionCount: number,
): { completed: boolean; index: number } {
  const local = readLocal()[lessonId];
  if (!local) return { completed: false, index: 0 };
  const index = local.position
    ? Math.min(sectionCount - 1, Math.floor(local.position))
    : 0;
  return { completed: Boolean(local.completed), index };
}

type Props = {
  courseId: string;
  courseSlug: string;
  courseTitle: string;
  moduleTitle: string;
  lesson: DemoLesson;
  content: InteractiveLessonContent;
  theme: WineTheme;
  nextHref: string | null;
  examHref: string | null;
  isLastLesson: boolean;
  category?: string;
};

function SectionVisualView({
  visual,
  fallbackIllustration,
}: {
  visual?: SectionVisual;
  fallbackIllustration: InteractiveLessonContent["sections"][number]["illustration"];
}) {
  if (visual?.kind === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={visual.src}
        alt={visual.alt}
        className="wine-section-img"
      />
    );
  }
  if (visual?.kind === "embed") {
    return (
      <iframe
        src={visual.src}
        title={visual.title}
        className="wine-embed"
        style={{ minHeight: visual.minHeight ?? 420 }}
        loading="lazy"
      />
    );
  }
  return (
    <WineIllustration
      kind={visual?.kind === "svg" ? visual.name : fallbackIllustration}
    />
  );
}

function BlockView({ block }: { block: InteractiveBlock }) {
  switch (block.type) {
    case "prose":
      return <p className="wine-prose">{block.text}</p>;
    case "bullets":
      return (
        <ul className="wine-bullets">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "stat-row":
      return (
        <div className="wine-stats">
          {block.items.map((s) => (
            <div key={s.label} className="wine-stat">
              <span className="wine-stat-value">{s.value}</span>
              <span className="wine-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      );
    case "varieties":
      return (
        <div className="wine-varieties">
          {block.white.length > 0 ? (
            <div>
              <p className="wine-var-heading">Blancas</p>
              <div className="wine-var-list">
                {block.white.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
            </div>
          ) : null}
          {block.red.length > 0 ? (
            <div>
              <p className="wine-var-heading">Tintas</p>
              <div className="wine-var-list wine-var-red">
                {block.red.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      );
    case "wine-styles":
      return (
        <div className="wine-styles">
          {block.styles.map((s) => (
            <div key={s.name} className="wine-style-row">
              <strong>{s.name}</strong>
              <span>{s.note}</span>
            </div>
          ))}
        </div>
      );
    case "callout":
      return (
        <aside className="wine-callout">
          <p className="wine-callout-title">{block.title}</p>
          <p>{block.text}</p>
        </aside>
      );
    case "image":
      return (
        <figure className="wine-inline-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.src} alt={block.alt} className="wine-inline-img" />
          {block.caption ? (
            <figcaption>{block.caption}</figcaption>
          ) : null}
        </figure>
      );
    case "embed":
      return (
        <iframe
          src={block.src}
          title={block.title}
          className="wine-embed wine-embed-block"
          style={{ minHeight: block.minHeight ?? 480 }}
          loading="lazy"
        />
      );
    case "classify-cards":
      return <ClassifyCards items={block.items} />;
    case "crianza-ladder":
      return <CrianzaLadder levels={block.levels} />;
    default:
      return null;
  }
}

export function InteractiveLessonPlayer({
  courseId,
  courseSlug,
  courseTitle,
  moduleTitle,
  lesson,
  content,
  theme,
  nextHref,
  examHref,
  isLastLesson,
  category = "",
}: Props) {
  const tint = categoryGradient(category);
  const catStyle = {
    "--cat-from": tint.from,
    "--cat-to": tint.to,
  } as CSSProperties;
  const sections = content.sections;
  const [active, setActive] = useState(0);
  const [revealed, setRevealed] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [diplomaNotice, setDiplomaNotice] = useState<string | null>(null);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const progressPct = useMemo(() => {
    if (sections.length === 0) return 0;
    const base = (revealed + (completed ? 1 : 0)) / (sections.length + 1);
    return Math.min(100, Math.round(base * 100));
  }, [revealed, completed, sections.length]);

  const flush = useCallback(
    async (prog: number, done: boolean) => {
      const payload = {
        progress: prog,
        position: active,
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
            position: active,
            completed: done,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as {
            diploma?: { courseTitle: string } | null;
          };
          if (data.diploma?.courseTitle) {
            setDiplomaNotice(data.diploma.courseTitle);
          }
        }
      } catch {
        /* local only */
      }
    },
    [active, courseId, lesson.id],
  );

  useEffect(() => {
    const resume = resumeFromLocal(lesson.id, sections.length);
    startTransition(() => {
      setCompleted(resume.completed);
      setActive(resume.index);
      setRevealed(resume.index);
    });
  }, [lesson.id, sections.length]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      startTransition(() => setRevealed((r) => Math.max(r, active)));
    }, 40);
    return () => window.clearTimeout(t);
  }, [active]);

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        detachAudioHandlers(audio);
        audioRef.current = null;
      }
    };
  }, []);

  function detachAudioHandlers(audio: HTMLAudioElement) {
    audio.onended = null;
    audio.onerror = null;
    audio.onpause = null;
  }

  function stopSpeech() {
    window.speechSynthesis?.cancel();
    utterRef.current = null;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      detachAudioHandlers(audio);
      audioRef.current = null;
    }
    setSpeaking(false);
  }

  function playNarration() {
    const section = sections[active];
    if (!section || typeof window === "undefined") {
      return;
    }
    stopSpeech();

    if (section.audioSrc) {
      const audio = new Audio(section.audioSrc);
      audioRef.current = audio;
      audio.onended = () => {
        setSpeaking(false);
        detachAudioHandlers(audio);
        if (audioRef.current === audio) audioRef.current = null;
      };
      audio.onerror = () => {
        setSpeaking(false);
        detachAudioHandlers(audio);
        if (audioRef.current === audio) audioRef.current = null;
      };
      setSpeaking(true);
      void audio.play().catch(() => {
        setSpeaking(false);
        detachAudioHandlers(audio);
        if (audioRef.current === audio) audioRef.current = null;
      });
      return;
    }

    if (!window.speechSynthesis) {
      return;
    }
    const utter = new SpeechSynthesisUtterance(section.narration);
    utter.lang = "es-ES";
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    utterRef.current = utter;
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  }

  async function markComplete() {
    setCompleted(true);
    stopSpeech();
    await flush(1, true);
  }

  function goNext() {
    stopSpeech();
    if (active < sections.length - 1) {
      const next = active + 1;
      setActive(next);
      void flush((next + 1) / (sections.length + 1), false);
      return;
    }
    void markComplete();
  }

  function goPrev() {
    stopSpeech();
    setActive((a) => Math.max(0, a - 1));
  }

  const section = sections[active];

  return (
    <div
      className={`wine-shell theme-${theme}`}
      data-theme={theme}
      style={catStyle}
    >
      <div className="wine-shell-inner">
        <nav className="wine-crumb">
          <Link href={`/catalog/${courseSlug}`}>{courseTitle}</Link>
          <span>/</span>
          <span>{moduleTitle}</span>
        </nav>

        <header className="wine-hero">
          <p className="wine-hero-label">{content.heroLabel}</p>
          <h1>{lesson.title}</h1>
          <p className="wine-hero-sum">{lesson.summary}</p>
        </header>

        <div className="wine-progress">
          <div className="wine-progress-meta">
            <span>
              Sección {active + 1} / {sections.length}
            </span>
            <span>
              {progressPct}%{completed ? " · completada" : ""}
            </span>
          </div>
          <div className="wine-progress-track">
            <div
              className="wine-progress-fill"
              style={{ width: `${Math.max(progressPct, ((active + 1) / sections.length) * 90)}%` }}
            />
          </div>
        </div>

        {section ? (
          <article
            key={section.id}
            className={`wine-section ${revealed >= active ? "is-in" : ""}`}
          >
            <div
              className={`wine-section-visual${
                section.visual?.kind === "embed" ||
                section.blocks.some((b) => b.type === "embed")
                  ? " wine-section-visual-wide"
                  : ""
              }`}
            >
              <SectionVisualView
                visual={section.visual}
                fallbackIllustration={section.illustration}
              />
            </div>
            <div className="wine-section-body">
              <div className="wine-section-head">
                <h2>{section.title}</h2>
                <div className="wine-audio">
                  <button
                    type="button"
                    className="wine-audio-btn"
                    onClick={speaking ? stopSpeech : playNarration}
                    aria-pressed={speaking}
                  >
                    {speaking ? "Detener audio" : "Escuchar sección"}
                  </button>
                </div>
              </div>
              <p className="wine-narration-preview">{section.narration}</p>
              <div className="wine-blocks">
                {section.blocks.map((b, i) => (
                  <div
                    key={`${section.id}-${i}`}
                    className="wine-block"
                    style={{ animationDelay: `${120 + i * 70}ms` }}
                  >
                    <BlockView block={b} />
                  </div>
                ))}
              </div>
            </div>
          </article>
        ) : null}

        <div className="wine-controls">
          <button
            type="button"
            className="wine-btn ghost"
            onClick={goPrev}
            disabled={active === 0}
          >
            Anterior
          </button>
          {active < sections.length - 1 ? (
            <button type="button" className="wine-btn primary" onClick={goNext}>
              Siguiente sección
            </button>
          ) : !completed ? (
            <button type="button" className="wine-btn primary" onClick={() => void markComplete()}>
              Completar lección
            </button>
          ) : nextHref ? (
            <Link href={nextHref} className="wine-btn primary">
              Siguiente lección
            </Link>
          ) : isLastLesson && examHref ? (
            <Link href={examHref} className="wine-btn primary">
              Ir al examen final
            </Link>
          ) : (
            <Link href={`/catalog/${courseSlug}`} className="wine-btn primary">
              Volver al temario
            </Link>
          )}
        </div>

        {diplomaNotice ? (
          <p className="wine-diploma-note" role="status">
            Diploma emitido para «{diplomaNotice}».{" "}
            <Link href="/diplomas">Ver mis diplomas</Link>
          </p>
        ) : null}

        <div className="wine-section-dots" role="tablist" aria-label="Secciones">
          {sections.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={i === active ? "is-active" : ""}
              onClick={() => {
                stopSpeech();
                setActive(i);
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
