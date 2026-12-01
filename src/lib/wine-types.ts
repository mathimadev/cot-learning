/** Shared types for interactive wine-region courses. */

export type WineTheme = "aragon" | "andalucia";

export type IllustratorKind =
  | "map-aragon"
  | "map-spain"
  | "vineyard-hills"
  | "monastery"
  | "barrel-cellar"
  | "grape-cluster"
  | "sherry-solera"
  | "atlantic-coast"
  | "sun-dried-grapes"
  | "aging-ladder";

export type SectionVisual =
  | { kind: "svg"; name: IllustratorKind }
  | { kind: "image"; src: string; alt: string }
  | { kind: "embed"; src: string; title: string; minHeight?: number };

export type InteractiveBlock =
  | { type: "prose"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "stat-row"; items: { label: string; value: string }[] }
  | { type: "varieties"; white: string[]; red: string[] }
  | { type: "wine-styles"; styles: { name: string; note: string }[] }
  | { type: "callout"; title: string; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | {
      type: "embed";
      src: string;
      title: string;
      minHeight?: number;
    }
  | {
      type: "classify-cards";
      items: { code: string; label: string; detail: string }[];
    }
  | {
      type: "crianza-ladder";
      levels: {
        name: string;
        summary: string;
        tinto?: string;
        blanco?: string;
      }[];
    };

export type InteractiveSection = {
  id: string;
  title: string;
  /** Narration script for SpeechSynthesis / audio controls */
  narration: string;
  /** Optional pre-recorded MP3; when set, player uses it instead of Web Speech. */
  audioSrc?: string;
  /** Preferred visual; falls back to `illustration` SVG when omitted. */
  visual?: SectionVisual;
  /** Legacy SVG illustration (Aragón + older Andalucía sections). */
  illustration: IllustratorKind;
  blocks: InteractiveBlock[];
};

export type InteractiveLessonContent = {
  lessonId: string;
  theme: WineTheme;
  heroLabel: string;
  sections: InteractiveSection[];
};

export type ExamQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  /** Index into choices */
  correctIndex: number;
};

export type CourseExam = {
  courseId: string;
  title: string;
  passPct: number;
  questions: ExamQuestion[];
};
