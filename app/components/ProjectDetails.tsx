import type { ReactNode } from "react";

export const projectActionClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
export const projectInputClass = "min-h-11 w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-base text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export default function ProjectDetails({ title, children }: { title: string; children: ReactNode }) {
  return <details className="group overflow-hidden rounded-xl border border-slate-200 bg-white">
    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
      <span>{title}</span><i className="fas fa-chevron-down shrink-0 text-xs text-blue-700 group-open:rotate-180" aria-hidden="true" />
    </summary>
    <div className="space-y-4 border-t border-slate-200 p-4 sm:p-5">{children}</div>
  </details>;
}
