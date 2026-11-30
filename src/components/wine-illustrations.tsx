import type { IllustratorKind } from "@/lib/wine-types";

type Props = {
  kind: IllustratorKind;
  className?: string;
};

/** Vector scenes for wine lessons — no stock photos. */
export function WineIllustration({ kind, className = "" }: Props) {
  const common = `wine-illust ${className}`;
  switch (kind) {
    case "map-aragon":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <defs>
            <linearGradient id="agSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--w-sky-top)" />
              <stop offset="100%" stopColor="var(--w-sky-bot)" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#agSky)" rx="12" />
          <path
            d="M0 130 L40 110 L80 125 L120 95 L160 115 L200 85 L240 105 L280 75 L320 95 L320 200 L0 200 Z"
            fill="var(--w-land)"
            opacity="0.9"
          />
          <path
            d="M180 88 L200 50 L220 88 Z"
            fill="var(--w-peak)"
            className="wine-peak"
          />
          <path
            d="M210 95 L235 55 L260 95 Z"
            fill="var(--w-peak)"
            opacity="0.75"
            className="wine-peak"
          />
          <circle cx="230" cy="125" r="18" fill="var(--w-accent)" opacity="0.85" />
          <text
            x="230"
            y="129"
            textAnchor="middle"
            fill="var(--w-ink)"
            fontSize="9"
            fontWeight="600"
          >
            ZGZ
          </text>
          <text x="24" y="28" fill="var(--w-muted)" fontSize="11" fontWeight="600">
            Aragón
          </text>
        </svg>
      );
    case "map-spain":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-bot)" rx="12" />
          <ellipse cx="160" cy="100" rx="110" ry="70" fill="var(--w-land)" />
          <ellipse
            cx="155"
            cy="145"
            rx="55"
            ry="28"
            fill="var(--w-accent)"
            opacity="0.55"
            className="wine-pulse"
          />
          <text
            x="155"
            y="150"
            textAnchor="middle"
            fill="var(--w-ink)"
            fontSize="10"
            fontWeight="700"
          >
            Andalucía
          </text>
          <path
            d="M40 40 Q160 20 280 45"
            stroke="var(--w-muted)"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
          <text x="24" y="28" fill="var(--w-muted)" fontSize="11" fontWeight="600">
            España
          </text>
        </svg>
      );
    case "vineyard-hills":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-top)" rx="12" />
          <path
            d="M0 140 Q80 100 160 130 T320 110 L320 200 L0 200 Z"
            fill="var(--w-land)"
          />
          {[40, 80, 120, 160, 200, 240, 280].map((x) => (
            <g key={x} className="wine-vine">
              <line
                x1={x}
                y1="150"
                x2={x}
                y2="175"
                stroke="var(--w-peak)"
                strokeWidth="2"
              />
              <circle cx={x} cy="148" r="6" fill="var(--w-accent)" />
            </g>
          ))}
          <circle cx="260" cy="40" r="18" fill="var(--w-sun)" className="wine-sun" />
        </svg>
      );
    case "monastery":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-bot)" rx="12" />
          <path
            d="M0 160 L320 160 L320 200 L0 200 Z"
            fill="var(--w-land)"
          />
          <rect x="110" y="70" width="100" height="90" fill="var(--w-muted)" opacity="0.35" />
          <polygon points="100,70 160,35 220,70" fill="var(--w-peak)" />
          <rect x="145" y="110" width="30" height="50" fill="var(--w-sky-top)" />
          <rect x="120" y="90" width="18" height="22" fill="var(--w-sky-top)" opacity="0.7" />
          <rect x="182" y="90" width="18" height="22" fill="var(--w-sky-top)" opacity="0.7" />
          <circle cx="160" cy="55" r="4" fill="var(--w-accent)" className="wine-pulse" />
        </svg>
      );
    case "barrel-cellar":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-bot)" rx="12" />
          {[70, 160, 250].map((x, i) => (
            <g key={x} className="wine-barrel" style={{ animationDelay: `${i * 120}ms` }}>
              <ellipse
                cx={x}
                cy="130"
                rx="38"
                ry="48"
                fill="var(--w-land)"
                stroke="var(--w-peak)"
                strokeWidth="3"
              />
              <line
                x1={x - 38}
                y1="130"
                x2={x + 38}
                y2="130"
                stroke="var(--w-peak)"
                strokeWidth="2"
              />
              <ellipse cx={x} cy="130" rx="12" ry="16" fill="var(--w-accent)" opacity="0.5" />
            </g>
          ))}
        </svg>
      );
    case "grape-cluster":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-top)" rx="12" />
          <path
            d="M160 30 C160 30 140 60 150 90"
            stroke="var(--w-peak)"
            strokeWidth="3"
            fill="none"
          />
          {[
            [150, 95],
            [170, 95],
            [140, 115],
            [160, 115],
            [180, 115],
            [150, 135],
            [170, 135],
            [160, 155],
          ].map(([cx, cy], i) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="14"
              fill="var(--w-accent)"
              opacity={0.75 + (i % 3) * 0.08}
              className="wine-grape"
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
          <ellipse cx="200" cy="55" rx="28" ry="14" fill="var(--w-land)" opacity="0.8" />
        </svg>
      );
    case "sherry-solera":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-bot)" rx="12" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].slice(0, 4 - row).map((col) => {
              const x = 70 + col * 50 + row * 25;
              const y = 150 - row * 42;
              return (
                <ellipse
                  key={`${row}-${col}`}
                  cx={x}
                  cy={y}
                  rx="22"
                  ry="18"
                  fill="var(--w-land)"
                  stroke="var(--w-sun)"
                  strokeWidth="2"
                  className="wine-barrel"
                  style={{ animationDelay: `${(row * 4 + col) * 60}ms` }}
                />
              );
            }),
          )}
          <text x="24" y="28" fill="var(--w-muted)" fontSize="11" fontWeight="600">
            Solera
          </text>
        </svg>
      );
    case "atlantic-coast":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-top)" rx="12" />
          <path
            d="M0 90 Q40 70 80 95 T160 85 T240 100 T320 80 L320 200 L0 200 Z"
            fill="var(--w-sea)"
            className="wine-wave"
          />
          <path
            d="M0 140 L120 140 L180 110 L320 130 L320 200 L0 200 Z"
            fill="var(--w-land)"
          />
          <path
            d="M200 120 L205 90 L210 120 M205 90 L205 75"
            stroke="var(--w-peak)"
            strokeWidth="2"
            fill="none"
          />
          <polygon points="205,75 195,85 215,85" fill="var(--w-accent)" />
        </svg>
      );
    case "sun-dried-grapes":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-top)" rx="12" />
          <circle cx="260" cy="45" r="28" fill="var(--w-sun)" className="wine-sun" />
          <rect
            x="40"
            y="110"
            width="200"
            height="50"
            rx="4"
            fill="var(--w-land)"
            opacity="0.85"
          />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse
              key={i}
              cx={60 + i * 30}
              cy="130"
              rx="10"
              ry="14"
              fill="var(--w-accent)"
              className="wine-grape"
              style={{ animationDelay: `${i * 100}ms` }}
            />
          ))}
          <text x="24" y="28" fill="var(--w-muted)" fontSize="11" fontWeight="600">
            Asoleo
          </text>
        </svg>
      );
    case "aging-ladder":
      return (
        <svg viewBox="0 0 320 200" className={common} aria-hidden>
          <rect width="320" height="200" fill="var(--w-sky-bot)" rx="12" />
          {["Origen", "Crianza", "Reserva", "G. Reserva"].map((label, i) => {
            const y = 160 - i * 36;
            const w = 80 + i * 40;
            return (
              <g key={label} className="wine-step" style={{ animationDelay: `${i * 100}ms` }}>
                <rect
                  x={(320 - w) / 2}
                  y={y}
                  width={w}
                  height="28"
                  rx="6"
                  fill="var(--w-land)"
                  stroke="var(--w-accent)"
                  strokeWidth="1.5"
                  opacity={0.55 + i * 0.12}
                />
                <text
                  x="160"
                  y={y + 18}
                  textAnchor="middle"
                  fill="var(--w-ink)"
                  fontSize="11"
                  fontWeight="600"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      );
    default:
      return null;
  }
}
