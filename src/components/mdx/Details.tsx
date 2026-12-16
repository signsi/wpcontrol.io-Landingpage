import type { ReactNode } from 'react'

interface DetailsProps {
  title: string
  /** Standardmässig zugeklappt. `open` klappt beim Laden auf. */
  open?: boolean
  children: ReactNode
}

/**
 * Aufklappbarer Abschnitt für Material, das man nachschlägt und nicht
 * liest: Befehle, Textvorlagen, lange Listen. Natives <details>, damit
 * Tastatur, Suche im Browser und Screenreader ohne Skript funktionieren.
 */
export default function Details({ title, open = false, children }: DetailsProps) {
  return (
    <details
      open={open}
      className="prose-bleed group my-4 rounded-panel border border-line bg-raised px-5 py-3 open:bg-surface"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-[1rem] font-semibold text-primary [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <span
          aria-hidden="true"
          className="text-tertiary transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="mt-3 text-[0.9375rem] leading-[1.7] text-secondary [&>*+*]:mt-3">
        {children}
      </div>
    </details>
  )
}
