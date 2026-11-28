"use client";

import { useRef, useState, type ComponentPropsWithoutRef } from "react";

type PreProps = ComponentPropsWithoutRef<"pre"> & { "data-title"?: string };

export default function CodeBlock({ children, "data-title": title, ...props }: PreProps) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* unavailable clipboards */
    }
  }

  return (
    <div className="code-block">
      {title && <div className="code-title">{title}</div>}
      <pre ref={ref} {...props}>
        {children}
      </pre>
      <button type="button" onClick={copy} className="code-copy" aria-label="Copy code">
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}