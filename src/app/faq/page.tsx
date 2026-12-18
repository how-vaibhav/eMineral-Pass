import { CircleHelp } from "lucide-react";
import { createPublicPageMetadata } from "@/lib/seo";

export const metadata = createPublicPageMetadata({
  title: "FAQ",
  description:
    "Find answers about mineral transport authorization, digital eForm-C processing, QR pass verification, and compliance workflows in MineralTrack.",
  path: "/faq",
});

const faqs = [
  {
    question: "What is MineralTrack?",
    answer:
      "MineralTrack is a digital mineral transport authorization platform that helps issue, track, and verify eForm-C passes and QR-based mineral movement records.",
  },
  {
    question: "Who can use the platform?",
    answer:
      "The platform is designed for mineral transport operators, license hosts, compliance teams, and agencies that require a transparent and auditable pass workflow.",
  },
  {
    question: "How does QR verification work?",
    answer:
      "Each pass is generated with a unique QR code that can be scanned to validate pass details and confirm the associated transport record.",
  },
  {
    question: "Is the system built for compliance?",
    answer:
      "Yes. The platform is structured around the operational and documentation flow used for mineral transport authorization and record verification.",
  },
];

export default function FAQPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-32 h-112 w-md rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute -right-40 top-144 h-120 w-120 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <section className="relative mb-10 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/20">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-br from-blue-500/8 via-transparent to-cyan-500/10"
          />
          <div className="relative flex flex-col items-center gap-6 px-7 py-10 text-center sm:px-10 sm:py-14">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/8 text-cyan-600 shadow-sm shadow-cyan-950/5 dark:text-cyan-400">
              <CircleHelp className="h-8 w-8" />
            </div>
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                FAQ
              </p>
              <h1 className="text-3xl font-black leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
                Common questions about digital mineral transport authorization.
              </h1>
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
        {faqs.map((faq) => (
          <article
            key={faq.question}
            className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/35 hover:shadow-xl hover:shadow-cyan-950/8 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-cyan-400/25 dark:hover:shadow-black/30 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/8 blur-2xl transition-opacity group-hover:opacity-100"
            />
            <div className="relative flex items-start gap-4">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <CircleHelp className="h-5 w-5" />
              </div>
              <div>
                <h2 className="mb-3 text-lg font-bold leading-snug tracking-tight text-slate-950 dark:text-white sm:text-xl">
                  {faq.question}
                </h2>
                <p className="leading-7 text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </div>
            </div>
          </article>
        ))}
        </section>
      </div>
    </main>
  );
}
