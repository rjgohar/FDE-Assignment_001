import Link from "next/link";
import type { ReactNode } from "react";
import { MAX_BOX } from "@/lib/leitner";

/** Shared styles so all three pages look like one app. */
export const pageClass =
  "mx-auto w-full max-w-xl px-4 py-8 sm:px-6 sm:py-12 flex flex-col gap-8";

// Size, padding and weight live only in the variants below, never in the base,
// so no element ever gets two competing min-h-* / px-* classes.
const buttonBase =
  "inline-flex items-center justify-center rounded-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed";

/** Large tap target for the study screen; callers add the colours. */
export const largeButtonClass = `${buttonBase} min-h-14 px-4 text-lg font-bold`;

export const primaryColors = "bg-ink text-card hover:bg-ink-soft";

export const primaryButtonClass = `${buttonBase} min-h-11 px-4 font-semibold ${primaryColors}`;

export const dangerButtonClass = `${buttonBase} min-h-11 px-3 text-sm font-semibold text-margin hover:bg-margin/10`;

export const inputClass =
  "min-h-11 w-full min-w-0 rounded-md border-2 border-ink/20 bg-card px-3 text-base text-ink placeholder:text-ink-soft/70 aria-invalid:border-margin";

export const errorClass = "text-sm font-semibold text-margin";

export const surfaceClass = "rounded-lg border border-ink/10 bg-card";

export const panelClass = `${surfaceClass} p-4 sm:p-5`;

export const emptyStateClass =
  "rounded-lg border-2 border-dashed border-ink/20 p-6 text-ink-soft";

export const deckTitleClass =
  "min-w-0 text-3xl font-extrabold tracking-tight break-words";

export function BackLink(props: { href: string; children: ReactNode }) {
  return (
    <Link
      href={props.href}
      className="self-start -mx-1 inline-flex min-h-11 items-center px-1 text-ink-soft underline-offset-4 hover:text-ink hover:underline"
    >
      {props.children}
    </Link>
  );
}

/** "Box N" plus five steps filled up to N, so box levels scan at a glance. */
export function BoxBadge({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft">
      <span aria-hidden="true" className="flex items-end gap-0.5">
        {Array.from({ length: MAX_BOX }, (_, i) => (
          <span
            key={i}
            className={`w-1.5 rounded-sm ${i < box ? "bg-pass" : "bg-rule"}`}
            style={{ height: `${8 + i * 3}px` }}
          />
        ))}
      </span>
      Box {box}
    </span>
  );
}
