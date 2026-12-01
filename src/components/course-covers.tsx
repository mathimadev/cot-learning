import {
  categoryGradient,
  coverSrcForSlug,
} from "@/lib/catalog-categories";

type CoverProps = {
  className?: string;
  title?: string;
  uid?: string;
};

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

export function CoverGeneric({
  className,
  title = "Curso",
  seed = 0,
  uid = "g",
  from = "#011936",
  to = "#465362",
}: CoverProps & { seed?: number; from?: string; to?: string }) {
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
          <stop offset="0%" stopColor={from} />
          <stop offset="55%" stopColor={to} />
          <stop offset="100%" stopColor="#05070a" />
        </linearGradient>
        <radialGradient id={`${id}glow`} cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor={from} stopOpacity="0.55" />
          <stop offset="100%" stopColor={to} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="600" fill={`url(#${id}bg)`} />
      <rect width="400" height="600" fill={`url(#${id}glow)`} />
      <path
        d="M0 320 L400 260 L400 600 L0 600 Z"
        fill="#000"
        opacity="0.25"
      />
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

export function CourseCover({
  slug,
  title,
  category,
  className,
  index = 0,
}: {
  slug: string;
  title: string;
  category?: string;
  className?: string;
  index?: number;
}) {
  const uid = `${slug}-${index}`.replace(/[^a-z0-9-]/gi, "");
  const src = coverSrcForSlug(slug);
  const tint = categoryGradient(category ?? "");

  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={className}
        src={src}
        alt={title}
        width={400}
        height={600}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        data-cover-from={tint.from}
        data-cover-to={tint.to}
      />
    );
  }

  return (
    <CoverGeneric
      className={className}
      title={title}
      seed={index}
      uid={uid || `g${index}`}
      from={tint.from}
      to={tint.to}
    />
  );
}

/** Wide hero backdrop variant (same art, stretched). */
export function HeroBackdrop({
  slug,
  title,
  category,
}: {
  slug: string;
  title: string;
  category?: string;
}) {
  return (
    <div className="stream-hero-art" aria-hidden>
      <CourseCover slug={slug} title={title} category={category} index={0} />
    </div>
  );
}
