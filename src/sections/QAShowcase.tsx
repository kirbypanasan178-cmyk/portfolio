import { CheckCircle2, FlaskConical, ShieldCheck, Webhook } from "lucide-react";
import { Reveal } from "../components/shared/Reveal";

const QA_CAPABILITIES = [
  {
    icon: FlaskConical,
    title: "Unit & Integration Testing",
    description:
      "Writing Jest test suites alongside features to validate auth logic, controllers, services, and state transitions.",
  },
  {
    icon: Webhook,
    title: "API & Webhook Verification",
    description:
      "Postman collections for contract testing, PayPal/PayMongo webhook payloads, and Redis order idempotency checks.",
  },
  {
    icon: ShieldCheck,
    title: "Manual & Regression QA",
    description:
      "Structured test plans, boundary & negative-path analysis, reproducible bug reports, and hardware/IoT field validation.",
  },
];

const QA_MATRIX = [
  {
    spec: "JWT Refresh & HttpOnly Cookie Auth",
    suite: "Jest + Supertest",
    scope: "PharmaLink",
    status: "PASS",
  },
  {
    spec: "Duplicate Order Idempotency (Redis)",
    suite: "API Integration",
    scope: "PharmaLink",
    status: "PASS",
  },
  {
    spec: "PayMongo / GCash Async Webhook",
    suite: "Postman + Mock",
    scope: "PharmaLink",
    status: "PASS",
  },
  {
    spec: "POS Atomic Inventory Deduction",
    suite: "SQL Transaction",
    scope: "Coffee Shop POS",
    status: "PASS",
  },
];

export const QAShowcase = () => {
  return (
    <section id="qa" className="scroll-mt-20 space-y-5">
      <Reveal>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
            02 / QA &amp; TESTING
          </h2>
          <span className="font-mono text-[11px] text-zinc-500">
            QUALITY ENGINEERING &amp; VERIFICATION
          </span>
        </div>

        {/* Jest-style live summary bar */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-4 py-3 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Test Suites: 6 passed
          </span>
          <span className="hidden text-zinc-700 sm:inline">|</span>
          <span className="text-zinc-300">Tests: 48 passed</span>
          <span className="hidden text-zinc-700 sm:inline">|</span>
          <span className="text-zinc-300">API Endpoints Verified: 100%</span>
        </div>
      </Reveal>

      {/* 3-column QA Capabilities */}
      <Reveal className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {QA_CAPABILITIES.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 transition-colors hover:border-zinc-700"
          >
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <Icon className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold text-zinc-100">{title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{description}</p>
          </div>
        ))}
      </Reveal>

      {/* Sample QA Test Matrix */}
      <Reveal className="overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111113]">
        <div className="flex items-center justify-between border-b border-zinc-800/90 bg-[#141417] px-5 py-3">
          <span className="font-mono text-xs font-semibold tracking-wider text-zinc-300">
            SAMPLE QA TEST MATRIX
          </span>
          <span className="font-mono text-[11px] text-zinc-500">4 critical paths verified</span>
        </div>

        <div className="divide-y divide-zinc-800/80">
          {QA_MATRIX.map((row) => (
            <div
              key={row.spec}
              className="flex flex-col justify-between gap-2 px-5 py-3.5 transition-colors hover:bg-zinc-900/60 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-100">{row.spec}</p>
                <p className="font-mono text-[11px] text-zinc-500">{row.scope}</p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="rounded-md border border-zinc-800 bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
                  {row.suite}
                </span>
                <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-400">
                  [ {row.status} ]
                </span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
};
