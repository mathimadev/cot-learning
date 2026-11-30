"use client";

import { useState } from "react";

type Level = {
  name: string;
  summary: string;
  tinto?: string;
  blanco?: string;
};

export function CrianzaLadder({ levels }: { levels: Level[] }) {
  const [active, setActive] = useState(0);
  const level = levels[active];

  return (
    <div className="wine-ladder">
      <div className="wine-ladder-steps" role="tablist" aria-label="Niveles de crianza">
        {levels.map((l, i) => (
          <button
            key={l.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`wine-ladder-step${i === active ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="wine-ladder-index">{i + 1}</span>
            {l.name}
          </button>
        ))}
      </div>
      {level ? (
        <div className="wine-ladder-panel" role="tabpanel">
          <h3>{level.name}</h3>
          <p>{level.summary}</p>
          {(level.tinto || level.blanco) && (
            <div className="wine-ladder-grid">
              {level.tinto ? (
                <div>
                  <p className="wine-var-heading">Tintos</p>
                  <p className="wine-prose">{level.tinto}</p>
                </div>
              ) : null}
              {level.blanco ? (
                <div>
                  <p className="wine-var-heading">Blancos</p>
                  <p className="wine-prose">{level.blanco}</p>
                </div>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
