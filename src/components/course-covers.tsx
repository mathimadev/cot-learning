type CoverProps = {
  className?: string;
  title?: string;
  uid?: string;
};

/** Cinematic poster art — SVG covers for catalog carousels / hero. */

export function CoverAragon({
  className,
  title = "Aragón",
  uid = "ar",
}: CoverProps) {
  const sky = `${uid}-sky`;
  const hill = `${uid}-hill`;
  const sun = `${uid}-sun`;
  return (
    <svg
      className={className}
      viewBox="0 0 400 600"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a3048" />
          <stop offset="55%" stopColor="#011936" />
          <stop offset="100%" stopColor="#0a0e14" />
        </linearGradient>
        <linearGradient id={hill} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3d4f3a" />
          <stop offset="100%" stopColor="#1e2a22" />
        </linearGradient>
        <radialGradient id={sun} cx="70%" cy="22%" r="28%">
          <stop offset="0%" stopColor="#e8c547" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#e8c547" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="600" fill={`url(#${sky})`} />
      <circle cx="280" cy="130" r="110" fill={`url(#${sun})`} />
      <path
        d="M0 360 L80 300 L140 340 L210 250 L280 320 L340 280 L400 330 L400 600 L0 600 Z"
        fill={`url(#${hill})`}
      />
      <path
        d="M0 430 L60 400 L120 445 L200 390 L270 450 L340 410 L400 455 L400 600 L0 600 Z"
        fill="#152018"
        opacity="0.9"
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M20 ${470 + i * 18} Q200 ${450 + i * 14} 380 ${475 + i * 16}`}
          fill="none"
          stroke="#6b2a38"
          strokeWidth="3"
          opacity={0.55 + i * 0.05}
        />
      ))}
      <text
        x="28"
        y="545"
        fill="#f2f4f6"
        fontFamily="system-ui, sans-serif"
        fontSize="36"
        fontWeight="700"
      >
        {title}
      </text>
      <text
        x="28"
        y="575"
        fill="#9aa5b1"
        fontFamily="system-ui, sans-serif"
        fontSize="14"
        letterSpacing="2"
      >
        ENÓLOGIA · D.O.
      </text>
    </svg>
  );
}

export function CoverAndalucia({
  className,
  title = "Andalucía",
  uid = "an",
}: CoverProps) {
  const sky = `${uid}-sky`;
  const sea = `${uid}-sea`;
  const gold = `${uid}-gold`;
  return (
    <svg
      className={className}
      viewBox="0 0 400 600"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2a1a12" />
          <stop offset="45%" stopColor="#011936" />
          <stop offset="100%" stopColor="#0c1a22" />
        </linearGradient>
        <linearGradient id={sea} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a6b6b" />
          <stop offset="100%" stopColor="#0d3538" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0b84a" />
          <stop offset="100%" stopColor="#9a7420" />
        </linearGradient>
      </defs>
      <rect width="400" height="600" fill={`url(#${sky})`} />
      <circle cx="320" cy="90" r="48" fill="#e0b84a" opacity="0.9" />
      <path
        d="M0 280 Q100 240 180 270 Q260 300 400 250 L400 420 L0 420 Z"
        fill="#3a2e22"
      />
      <path d="M0 400 L400 380 L400 520 L0 540 Z" fill={`url(#${sea})`} />
      <rect x="70" y="250" width="36" height="55" fill="#f3eee4" opacity="0.85" />
      <rect x="112" y="235" width="42" height="70" fill="#e8e0d2" opacity="0.9" />
      <rect x="160" y="255" width="30" height="50" fill="#f3eee4" opacity="0.8" />
      <polygon points="70,250 88,230 106,250" fill="#c4a035" />
      <polygon points="112,235 133,210 154,235" fill="#c4a035" />
      <polygon points="160,255 175,238 190,255" fill="#c4a035" />
      <ellipse cx="300" cy="470" rx="55" ry="28" fill={`url(#${gold})`} opacity="0.85" />
      <ellipse cx="300" cy="470" rx="40" ry="18" fill="#5c3a18" opacity="0.5" />
      <text
        x="28"
        y="545"
        fill="#f3eee4"
        fontFamily="system-ui, sans-serif"
        fontSize="32"
        fontWeight="700"
      >
        {title}
      </text>
      <text
        x="28"
        y="575"
        fill="#b5a994"
        fontFamily="system-ui, sans-serif"
        fontSize="14"
        letterSpacing="2"
      >
        ESPAÑA · INTERACTIVO
      </text>
    </svg>
  );
}

export function CoverGeneric({
  className,
  title = "Curso",
  seed = 0,
  uid = "g",
}: CoverProps & { seed?: number }) {
  const hues = [
    ["#011936", "#465362", "#7c3aed"],
    ["#0a1628", "#2f4a3c", "#3b82f6"],
    ["#120a18", "#465362", "#a855f7"],
    ["#061018", "#1e3a4c", "#14b8a6"],
    ["#180a10", "#463246", "#ef4444"],
    ["#0c1018", "#364152", "#f59e0b"],
  ] as const;
  const [a, b, c] = hues[seed % hues.length]!;
  const id = uid || `g${seed}`;
  const lines = wrapTitle(title, 18);

  return (
    <svg
      className={className}
      viewBox="0 0 400 600"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={a} />
          <stop offset="55%" stopColor={b} />
          <stop offset="100%" stopColor="#05070a" />
        </linearGradient>
        <radialGradient id={`${id}glow`} cx="75%" cy="20%" r="40%">
          <stop offset="0%" stopColor={c} stopOpacity="0.55" />
          <stop offset="100%" stopColor={c} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="600" fill={`url(#${id}bg)`} />
      <rect width="400" height="600" fill={`url(#${id}glow)`} />
      <circle cx="80" cy="480" r="120" fill={c} opacity="0.12" />
      <path
        d="M0 320 L400 260 L400 600 L0 600 Z"
        fill="#000"
        opacity="0.25"
      />
      <rect x="28" y="420" width="48" height="4" fill={c} />
      {lines.map((line, i) => (
        <text
          key={i}
          x="28"
          y={460 + i * 34}
          fill="#f2f4f6"
          fontFamily="system-ui, sans-serif"
          fontSize="28"
          fontWeight="700"
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

function wrapTitle(title: string, max: number): string[] {
  const words = title.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > max && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
    if (lines.length >= 3) break;
  }
  if (cur && lines.length < 3) lines.push(cur);
  return lines;
}

export function CourseCover({
  slug,
  title,
  className,
  index = 0,
}: {
  slug: string;
  title: string;
  className?: string;
  index?: number;
}) {
  const uid = `${slug}-${index}`.replace(/[^a-z0-9-]/gi, "");
  if (slug === "aragon-vinos") {
    return <CoverAragon className={className} title="Aragón" uid={uid} />;
  }
  if (slug === "espana-andalucia-vinos") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={className}
        src="/courses/espana/montilla-moriles.png"
        alt={title || "España · Andalucía"}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    );
  }
  return (
    <CoverGeneric
      className={className}
      title={title}
      seed={index}
      uid={uid || `g${index}`}
    />
  );
}

/** Wide hero backdrop variant (same art, stretched). */
export function HeroBackdrop({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  return (
    <div className="stream-hero-art" aria-hidden>
      <CourseCover slug={slug} title={title} index={0} />
    </div>
  );
}
