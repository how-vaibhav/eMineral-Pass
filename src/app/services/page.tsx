import { createPublicPageMetadata } from "@/lib/seo";
import {
  ArrowUpRight,
  FileCheck2,
  QrCode,
  ScanLine,
  ShieldCheck,
  Truck,
} from "lucide-react";

export const metadata = createPublicPageMetadata({
  title: "Mineral Transport Services",
  description:
    "Explore MineralTrack services for digital eForm-C processing, QR pass generation, mineral transport authorization, and verification workflows.",
  path: "/services",
});

const services = [
  {
    icon: FileCheck2,
    title: "eForm-C Issuance",
    text: "Create and manage transport authorization forms for mineral shipments with a digital workflow that keeps records organized and accessible.",
  },
  {
    icon: QrCode,
    title: "QR Pass Generation",
    text: "Generate a unique QR-enabled mineral pass for each trip, making route verification and document checks faster and more transparent.",
  },
  {
    icon: ShieldCheck,
    title: "Legal Compliance Tracking",
    text: "Monitor validity, expiry, and compliance checkpoints to help keep mineral movement documentation ready and auditable.",
  },
  {
    icon: ScanLine,
    title: "Public Verification",
    text: "Let agencies, checkpoints, or stakeholders verify pass authenticity quickly using a public verification pathway.",
  },
];

export default function ServicesPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-0 top-96 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <section className="relative mb-8 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/20">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-br from-cyan-500/8 via-transparent to-blue-600/10"
          />
          <div className="relative grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:p-14">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/8 px-4 py-2 text-sm font-semibold tracking-wide text-cyan-700 dark:text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-500" />
                Services
              </p>
              <h1 className="mb-5 text-4xl font-black leading-[1.08] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                Mineral transport solutions built for assurance, speed, and
                accountability.
              </h1>
              <p className="max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                MineralTrack helps mineral transport businesses and host agencies
                streamline eForm-C issuance, digital pass validation, and public
                verification while keeping records ready for oversight and compliance
                review.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto flex aspect-square w-full max-w-88 items-center justify-center"
            >
              <div className="absolute inset-5 rounded-full border border-cyan-500/15" />
              <div className="absolute inset-10 rounded-full border border-blue-500/15" />
              <div className="absolute inset-18 rounded-full bg-linear-to-br from-cyan-500/15 to-blue-600/15 blur-xl" />
              <div className="relative flex h-36 w-36 items-center justify-center rounded-[2rem] border border-white/80 bg-white/80 shadow-2xl shadow-cyan-900/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/90 dark:shadow-black/30">
                <Truck className="h-16 w-16 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div className="absolute right-5 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
                <ShieldCheck className="h-7 w-7 text-emerald-500" />
              </div>
              <div className="absolute bottom-8 left-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
                <QrCode className="h-7 w-7 text-blue-500" />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-950/8 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-cyan-400/30 dark:hover:shadow-black/30 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-linear-to-br from-cyan-500/10 to-blue-500/5 blur-2xl transition-opacity group-hover:opacity-100"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/15 bg-cyan-500/8 text-cyan-700 dark:text-cyan-300">
                    <Icon className="h-7 w-7" />
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 text-slate-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-500"
                  />
                </div>
                <h2 className="relative mb-3 text-xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                  {service.title}
                </h2>
                <p className="relative max-w-xl leading-7 text-slate-600 dark:text-slate-300">
                  {service.text}
                </p>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
