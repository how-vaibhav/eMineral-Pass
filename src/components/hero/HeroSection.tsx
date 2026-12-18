"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Shield, Zap, ScanLine, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { EncryptedText } from "@/components/ui/encrypted-text";
import TopoBackground from "@/components/kokonutui/topo-background";
import Link from "next/link";

const features = [
  {
    icon: <Zap className="w-4 h-4 text-cyan-500" />,
    title: "Instant PDF",
    sub: "Bilingual formatting",
    accent: "bg-cyan-500/10",
  },
  {
    icon: <ScanLine className="w-4 h-4 text-blue-500" />,
    title: "QR Verified",
    sub: "Scan at checkpoints",
    accent: "bg-blue-500/10",
  },
  {
    icon: <Shield className="w-4 h-4 text-emerald-500" />,
    title: "Govt Grade",
    sub: "AES-256 encrypted",
    accent: "bg-emerald-500/10",
  },
  {
    icon: <CheckCircle2 className="w-4 h-4 text-violet-500" />,
    title: "UP Compliant",
    sub: "Minerals Rules 2018",
    accent: "bg-violet-500/10",
  },
];

export function HeroSection() {
  const { isAuthenticated, user, isLoading } = useAuth();
  const showDashboard = !isLoading && isAuthenticated && !!user;

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="relative overflow-hidden bg-white pt-20 transition-colors duration-500 dark:bg-slate-950">
      
      {/* --- Premium Background Effects --- */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-cyan-400/20 blur-[80px] mix-blend-multiply animate-pulse dark:bg-cyan-500/10 dark:mix-blend-screen sm:h-120 sm:w-120 sm:blur-[120px]" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-blue-500/20 blur-[80px] mix-blend-multiply animate-pulse dark:bg-blue-600/10 dark:mix-blend-screen sm:h-140 sm:w-140 sm:blur-[130px]" style={{ animationDuration: '5s', animationDelay: '1s' }} />
      </div>

      <TopoBackground
        interval={0.11}
        speed={0.22}
        interactive
        seed={26}
        labels={false}
        className="min-h-[calc(90vh-5rem)] bg-transparent text-cyan-600 dark:text-cyan-300"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full max-w-5xl mx-auto text-center"
        >
        {/* Status Badge */}
        <motion.div variants={item} className="mb-8 sm:mb-10 flex justify-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inset-0 rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium tracking-wide">
              UP Minerals Rules, 2018 — Verified Compliant
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="text-4xl sm:text-6xl md:text-[6.5rem] font-extrabold tracking-tight leading-[1.05] mb-5 sm:mb-8"
        >
          <span className="block text-slate-900 dark:text-white mb-2">
            The Digital
          </span>
          <span className="block bg-linear-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent pb-4">
            <EncryptedText
              text="Mineral Track"
              revealDelayMs={50}
              flipDelayMs={30}
              encryptedClassName="text-slate-300 dark:text-slate-700"
              revealedClassName="text-transparent"
            />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="text-base sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed mb-10 sm:mb-12 font-medium px-2"
        >
          Generate tamper-proof QR transit passes for mineral transportation
          across Uttar Pradesh —{" "}
          <span className="text-slate-900 dark:text-slate-200 font-semibold">in under 3 seconds.</span>
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-12 sm:mb-16 px-2"
        >
          {showDashboard ? (
            <Link
              href="/dashboard/user"
              className="group relative inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 text-base font-bold text-white transition-all duration-300 bg-slate-900 dark:bg-white dark:text-slate-900 rounded-2xl hover:scale-105 hover:shadow-2xl hover:shadow-slate-900/20 dark:hover:shadow-white/20 w-full sm:w-auto"
            >
              Go to Dashboard
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <>
              <Link
                href="/auth/signup"
                className="group relative inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 text-base font-bold text-white transition-all duration-300 bg-blue-600 rounded-2xl hover:bg-blue-700 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 w-full sm:w-auto"
              >
                Get Started Now
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/auth/signin"
                className="group inline-flex items-center justify-center px-7 py-3.5 sm:px-8 sm:py-4 text-base font-bold text-slate-700 dark:text-slate-200 transition-all duration-300 bg-white dark:bg-white/5 border-2 border-slate-200 dark:border-white/10 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/10 hover:scale-105 w-full sm:w-auto"
              >
                Sign In
              </Link>
            </>
          )}
        </motion.div>

        {/* ── Feature Strip ── */}
        <motion.div variants={item} className="w-full">
          {/* Mobile: horizontal scroll pills */}
          <div className="sm:hidden w-full overflow-x-auto pb-2 -mx-4 px-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="flex gap-3 w-max">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="flex items-center gap-2.5 px-4 py-3 rounded-2xl border border-slate-200/60 dark:border-white/8 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl shadow-sm shrink-0"
                >
                  <div className={`w-8 h-8 rounded-xl ${f.accent} flex items-center justify-center shrink-0`}>
                    {f.icon}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{f.title}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">{f.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: original glassmorphic card */}
          <div className="hidden sm:block max-w-3xl mx-auto rounded-3xl border border-slate-200/50 dark:border-white/10 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-slate-200/20 dark:shadow-none">
            <div className="grid grid-cols-3 items-center divide-x divide-slate-200/60 dark:divide-white/10">
              {features.slice(0, 3).map((f) => (
                <div key={f.title} className="flex flex-col items-center gap-3 text-center px-4">
                  <div className={`w-12 h-12 rounded-xl ${f.accent} flex items-center justify-center`}>
                    {React.cloneElement(f.icon as React.ReactElement<any>, { className: "w-6 h-6 " + ((f.icon as React.ReactElement<any>).props.className || "").split(" ").slice(1).join(" ") })}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{f.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{f.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </motion.div>
      </TopoBackground>

      {/* Fade at bottom */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-linear-to-t from-white dark:from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
}

export default HeroSection;
