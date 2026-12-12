"use client";

import { useEffect, useState, type ReactNode } from "react";

type InkButtonProps = {
  className: string;
  label: string;
  children: ReactNode;
  // The paper plane leaves a mark until the reader folds it back.
  toggle?: boolean;
};

export function InkButton({
  className,
  label,
  children,
  toggle,
}: InkButtonProps) {
  const [active, setActive] = useState<boolean | null>(null);
  useEffect(() => setActive(false), []);

  useEffect(() => {
    if (!active || toggle) return;
    const timer = window.setTimeout(() => setActive(false), 2600);
    return () => window.clearTimeout(timer);
  }, [active, toggle]);

  return (
    <button
      className={className}
      type="button"
      aria-label={label}
      disabled={active === null}
      aria-pressed={toggle ? !!active : undefined}
      data-ink={active || undefined}
      onClick={() => setActive(toggle ? !active : true)}
    >
      {children}
    </button>
  );
}
