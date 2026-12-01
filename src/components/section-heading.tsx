import type { ReactNode } from "react";

export type SectionIcon = "list" | "catalog" | "play";

type Props = {
  title: string;
  icon?: SectionIcon;
  actions?: ReactNode;
  id?: string;
};

function Icon({ name }: { name: SectionIcon }) {
  if (name === "list") {
    return (
      <svg className="section-icon" viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M4 6h2v2H4V6zm4 0h12v2H8V6zM4 11h2v2H4v-2zm4 0h12v2H8v-2zM4 16h2v2H4v-2zm4 0h12v2H8v-2z"
        />
      </svg>
    );
  }
  if (name === "catalog") {
    return (
      <svg className="section-icon" viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"
        />
      </svg>
    );
  }
  return (
    <svg className="section-icon" viewBox="0 0 24 24" aria-hidden>
      <path fill="currentColor" d="M8 5v14l11-7L8 5z" />
    </svg>
  );
}

export function SectionHeading({ title, icon = "list", actions, id }: Props) {
  return (
    <div className="catalog-shelf-head section-head">
      <h2 className="section-title" id={id}>
        <span className="section-title-mark">
          <Icon name={icon} />
        </span>
        <span>{title}</span>
      </h2>
      {actions ? <div className="section-head-actions">{actions}</div> : null}
    </div>
  );
}
