/**
 * In-memory progress store for the demo API.
 * Client also mirrors to localStorage; server Map resets on process restart.
 */

export type LessonProgressRecord = {
  userId: string;
  lessonId: string;
  courseId: string;
  progress: number;
  position: number;
  completed: boolean;
  updatedAt: string;
};

const globalStore = globalThis as unknown as {
  __cotProgress?: Map<string, LessonProgressRecord>;
};

function store() {
  if (!globalStore.__cotProgress) {
    globalStore.__cotProgress = new Map();
  }
  return globalStore.__cotProgress;
}

function key(userId: string, lessonId: string) {
  return `${userId}:${lessonId}`;
}

export function getProgress(
  userId: string,
  lessonId: string,
): LessonProgressRecord | null {
  return store().get(key(userId, lessonId)) ?? null;
}

export function listProgressForUser(userId: string): LessonProgressRecord[] {
  return [...store().values()].filter((r) => r.userId === userId);
}

export function upsertProgress(
  input: Omit<LessonProgressRecord, "updatedAt"> & { updatedAt?: string },
): LessonProgressRecord {
  const prev = store().get(key(input.userId, input.lessonId));
  const progress = Math.max(prev?.progress ?? 0, Math.min(1, input.progress));
  const completed = Boolean(input.completed) || progress >= 0.9;
  const record: LessonProgressRecord = {
    userId: input.userId,
    lessonId: input.lessonId,
    courseId: input.courseId,
    progress,
    position: Math.max(0, input.position),
    completed,
    updatedAt: input.updatedAt ?? new Date().toISOString(),
  };
  store().set(key(input.userId, input.lessonId), record);
  return record;
}
