import Link from "next/link";
import { Badge } from "@/components/ui/badge";

/* ════════════════════════════════════════════════════════════════
   HOME PAGE — Landing / Entry Point
   
   Clean, minimal landing that showcases the design system.
   ════════════════════════════════════════════════════════════════ */

export default function Home() {
  return (
    <main className="min-h-screen bg-surface-50 flex items-center justify-center">
      <div className="text-center space-y-8 px-6 py-16 max-w-2xl mx-auto">
        {/* ── Logo ───────────────────────────────────────────── */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-glow">
            <span className="text-white font-bold text-2xl">A</span>
          </div>
        </div>

        {/* ── Title ──────────────────────────────────────────── */}
        <div className="space-y-4">
          <h1 className="text-display-sm text-surface-950">
            Amir Private Network
          </h1>
          <p className="text-body-xl text-surface-700">
            Premium network management dashboard
          </p>
        </div>

        {/* ── Status Badge ───────────────────────────────────── */}
        <div className="flex justify-center">
          <Badge variant="success" dot size="md">
            System Online
          </Badge>
        </div>

        {/* ── Actions ────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 h-12 px-6 bg-brand-600 text-white text-label-lg font-medium rounded-xl shadow-sm hover:bg-brand-500 hover:shadow-md active:bg-brand-700 active:shadow-sm active:scale-[0.98] transition-all duration-200 ease-premium"
          >
            Open Dashboard
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <Link
            href="/design-system"
            className="inline-flex items-center gap-2 h-12 px-6 bg-surface-200/60 text-surface-800 text-label-lg font-medium rounded-xl border border-surface-300/50 hover:bg-surface-300/60 hover:text-surface-950 active:bg-surface-400/60 active:scale-[0.98] transition-all duration-200 ease-premium"
          >
            Design System
          </Link>
        </div>

        {/* ── Footer ─────────────────────────────────────────── */}
        <p className="text-caption-md text-surface-500 pt-8">
          Phase 2B — Dashboard Experience
        </p>
      </div>
    </main>
  );
}
