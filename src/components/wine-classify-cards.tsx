"use client";

import { useState } from "react";

type Item = { code: string; label: string; detail: string };

export function ClassifyCards({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.code ?? null);

  return (
    <div className="wine-classify">
      {items.map((item) => {
        const isOpen = open === item.code;
        return (
          <button
            key={item.code}
            type="button"
            className={`wine-classify-card${isOpen ? " is-open" : ""}`}
            aria-expanded={isOpen}
            onClick={() => setOpen(isOpen ? null : item.code)}
          >
            <span className="wine-classify-code">{item.code}</span>
            <span className="wine-classify-label">{item.label}</span>
            {isOpen ? (
              <span className="wine-classify-detail">{item.detail}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
