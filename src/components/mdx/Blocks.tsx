import type { ReactNode } from "react";

const CALLOUTS = {
  note: { icon: "ℹ", title: "Note" },
  tip: { icon: "✦", title: "Tip" },
  warning: { icon: "⚠", title: "Warning" },
} as const;

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof CALLOUTS;
  title?: string;
  children: ReactNode;
}) {
  const { icon, title: defaultTitle } = CALLOUTS[type];
  return (
    <aside className="callout" data-type={type}>
      <p className="callout-title">
        <span aria-hidden>{icon}</span>
        {title ?? defaultTitle}
      </p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

export function PullQuote({ author, children }: { author?: string; children: ReactNode }) {
  return (
    <figure className="pullquote">
      <blockquote>{children}</blockquote>
      {author && <figcaption>— {author}</figcaption>}
    </figure>
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="stats">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}