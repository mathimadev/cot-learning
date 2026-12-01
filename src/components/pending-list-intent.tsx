"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  clearPendingListIntent,
  readPendingListIntent,
} from "@/lib/list-intent";

type Props = {
  signedIn: boolean;
};

/**
 * After login, complete a guest “mi lista” intent even if the user lands on a
 * page without CourseListActions for that course.
 */
export function PendingListIntentRunner({ signedIn }: Props) {
  const router = useRouter();
  const ran = useRef(false);

  useEffect(() => {
    if (!signedIn || ran.current) return;
    const intent = readPendingListIntent();
    if (!intent) return;
    ran.current = true;

    const path = `/api/me/wishlist/${encodeURIComponent(intent.courseId)}`;

    void (async () => {
      try {
        const res = await fetch(path, { method: "POST" });
        if (res.ok || res.status === 401) {
          clearPendingListIntent();
        }
        if (res.ok) {
          router.refresh();
          if (intent.returnTo && intent.returnTo !== window.location.pathname) {
            router.push(intent.returnTo);
          }
        }
      } catch {
        ran.current = false;
      }
    })();
  }, [signedIn, router]);

  return null;
}
