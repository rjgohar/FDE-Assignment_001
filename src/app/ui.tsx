import Link from "next/link";
import type { ReactNode } from "react";
import { MAX_BOX } from "@/lib/leitner";

/** Shared styles so all three pages look like one app. */
export const pageClass =
  "mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-12 flex flex-col gap-8";

// Size, padding and weight live only in the variants below, never in the base,
// so no element ever gets two competing min-h-* / px-* classes.
const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed";

/** Large tap target for the study screen; callers add the colours. */
export const largeButtonClass = `${buttonBase} min-h-14 px-5 text-lg font-semibold`;

export const primaryColors =
  "bg-accent text-white shadow-sm hover:bg-accent-strong";

export const primaryButtonClass = `${buttonBase} min-h-11 px-5 font-semibold ${primaryColors}`;

/** Quiet until hovered, so it is hard to hit by accident. */
export const deleteButtonClass = `${buttonBase} min-h-11 px-3 text-sm font-medium text-muted hover:bg-danger/10 hover:text-danger`;

export const inputClass =
  "min-h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-base text-fg shadow-sm placeholder:text-muted/70 focus:border-accent aria-invalid:border-danger";

export const labelClass = "text-sm font-semibold";

export const errorClass = "text-sm font-medium text-danger";

export const surfaceClass =
  "rounded-xl border border-line bg-surface shadow-sm";

export const panelClass = `${surfaceClass} p-4 sm:p-6`;

export const emptyStateClass =
  "rounded-xl border-2 border-dashed border-line p-8 text-center text-muted";

export const deckTitleClass =
  "min-w-0 text-3xl font-bold tracking-tight break-words";

export const sectionTitleClass = "text-lg font-semibold";

export function BackLink(props: { href: string; children: ReactNode }) {
  return (
    <Link
      href={props.href}
      className="self-start -mx-2 inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-muted hover:bg-line/60 hover:text-fg"
    >
      {props.children}
    </Link>
  );
}

/** "Box N" plus five bars filled up to N, so box levels scan at a glance. */
export function BoxBadge({ box }: { box: number }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-strong">
      <span aria-hidden="true" className="flex items-end gap-0.5">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`w-1 rounded-full ${i < box ? "bg-accent" : "bg-accent/20"}`}
            style={{ height: `${6 + i * 2}px` }}
          />
        ))}
      </span>
      Box {box}
    </span>
  );
}
