/**
 * In-memory exam attempt store (demo). Mirrors progress-store pattern.
 */

export type ExamAttempt = {
  userId: string;
  courseId: string;
  scorePct: number;
  passed: boolean;
  answers: Record<string, number>;
  attemptedAt: string;
};

const globalStore = globalThis as unknown as {
  __cotExams?: Map<string, ExamAttempt>;
};

function store() {
  if (!globalStore.__cotExams) {
    globalStore.__cotExams = new Map();
  }
  return globalStore.__cotExams;
}

function key(userId: string, courseId: string) {
  return `${userId}:${courseId}`;
}

export function getExamAttempt(
  userId: string,
  courseId: string,
): ExamAttempt | null {
  return store().get(key(userId, courseId)) ?? null;
}

export function hasPassedExam(userId: string, courseId: string): boolean {
  return Boolean(getExamAttempt(userId, courseId)?.passed);
}

export function saveExamAttempt(attempt: ExamAttempt): ExamAttempt {
  const prev = store().get(key(attempt.userId, attempt.courseId));
  // Keep a prior pass even if a later retake fails
  const passed = attempt.passed || Boolean(prev?.passed);
  const best: ExamAttempt = {
    ...attempt,
    passed,
    scorePct: Math.max(prev?.scorePct ?? 0, attempt.scorePct),
  };
  if (passed && prev?.passed && (prev.scorePct ?? 0) > attempt.scorePct) {
    best.answers = prev.answers;
    best.attemptedAt = prev.attemptedAt;
  }
  store().set(key(attempt.userId, attempt.courseId), best);
  return best;
}
