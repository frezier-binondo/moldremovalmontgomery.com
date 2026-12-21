import { CheckCircle2, PhoneCall, AlertTriangle } from "lucide-react";
import { CALLER_CHECKLIST } from "@/data/site";
import { CallNowButton } from "./CallNowButton";
import { Reveal } from "./MotionPrimitives";

interface CallerPrepSectionProps {
  cityLabel?: string;
  compact?: boolean;
}

export function CallerPrepSection({
  cityLabel = "Montgomery, AL",
  compact = false,
}: CallerPrepSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Reveal>
        <div className="bg-arch-grid overflow-hidden rounded-3xl border border-slate-800 bg-[#0b192c] text-white shadow-2xl shadow-slate-900/20">
          <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
                <PhoneCall className="h-3.5 w-3.5 text-[#f59e0b]" />
                Phone-Only Fast Dispatch • Zero Forms
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                What to Have Ready Before You Call in {cityLabel}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Mold spreads quickly in Central Alabama humidity, so we skip slow online lead forms
                completely. A quick two-minute phone call connects you straight to a local River
                Region specialist who can evaluate your building honestly.
              </p>

              <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <p>
                    <strong>Safety Tip:</strong> Avoid dry-scraping visible mold or aiming box fans
                    directly at affected walls before your call. If you notice sewage backup,
                    electrical hazards, or urgent respiratory symptoms, contact emergency or medical
                    services first.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <CallNowButton variant="primary" pulse />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className={`grid gap-3.5 ${compact ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}>
                {CALLER_CHECKLIST.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`rounded-2xl border border-white/10 bg-[#10243e]/80 p-4 backdrop-blur-sm ${
                      idx === CALLER_CHECKLIST.length - 1 && !compact ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#f59e0b]" />
                      <div>
                        <h3 className="text-sm font-bold text-white">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
