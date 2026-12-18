import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { resources } from "@/lib/data/resources";
import { createPublicPageMetadata } from "@/lib/seo";

export const metadata = createPublicPageMetadata({
  title: "Resources & Guides",
  description:
    "Explore our latest guides, regulatory updates, and resources for mineral transport compliance in Uttar Pradesh.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-28 h-120 w-120 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -right-40 top-136 h-128 w-lg rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <section className="relative mb-12 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-black/20">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-br from-cyan-500/8 via-transparent to-blue-600/10"
          />
          <div className="relative grid items-center gap-8 px-7 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:px-14 lg:py-16">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
                Resources & <span className="text-primary">Guides</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                Stay updated with the latest mining regulations, step-by-step guides for eForm-C, and technical insights on the MineralTrack platform.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="relative mx-auto flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44 lg:mr-3"
            >
              <div className="absolute inset-0 rounded-[2rem] bg-linear-to-br from-cyan-500/15 to-blue-600/15 blur-xl" />
              <div className="relative flex h-28 w-28 items-center justify-center rounded-[1.75rem] border border-white/80 bg-white/80 shadow-xl shadow-cyan-950/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-800/90 dark:shadow-black/30 sm:h-32 sm:w-32">
                <BookOpen className="h-14 w-14 text-cyan-600 dark:text-cyan-400" />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <Link
                href={`/resources/${resource.slug}`}
                key={resource.id}
                className="group block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950"
              >
                <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-cyan-500/40 group-hover:shadow-xl group-hover:shadow-cyan-950/8 dark:border-slate-800 dark:bg-slate-900/80 dark:group-hover:border-cyan-400/30 dark:group-hover:shadow-black/30 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-linear-to-br from-cyan-500/10 to-blue-600/5 blur-2xl"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="rounded-full border border-primary/15 bg-primary/8 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                          {resource.tags[0]}
                    </span>
                    <time
                      dateTime={resource.date}
                      className="pt-1 text-right text-xs font-medium text-slate-500 dark:text-slate-400"
                    >
                      {new Date(resource.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                  <h2 className="relative mt-7 line-clamp-2 text-xl font-bold leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-primary dark:text-white sm:text-2xl">
                    {resource.title}
                  </h2>
                  <p className="relative mt-4 line-clamp-3 flex-1 leading-7 text-slate-600 dark:text-slate-300">
                    {resource.excerpt}
                  </p>
                  <div className="relative mt-7 flex items-center justify-between border-t border-slate-200/80 pt-5 dark:border-slate-700/80">
                    <span className="text-sm font-semibold text-primary">
                      Read Article
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
