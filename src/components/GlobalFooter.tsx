"use client";

import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, ShieldCheck, ArrowUpRight, Zap, Leaf, Truck } from "lucide-react";
import { AnimatedLogo } from "@/components/ui/animated-logo";

export function GlobalFooter() {
  const { effectiveTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const isDark = effectiveTheme === "dark";

  return (
    <footer className="relative overflow-hidden pt-20 pb-10 border-t border-border/40 bg-background transition-colors">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <Link href="/" className="inline-block">
              <AnimatedLogo />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              The official digital platform for secure, transparent, and compliant mineral transport authorization across Uttar Pradesh. Empowering sustainable logistics through modern technology.
            </p>
            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground bg-muted/50 px-3 py-1.5 rounded-full border border-border/50">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                Govt. Approved
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-foreground bg-muted/50 px-3 py-1.5 rounded-full border border-border/50">
                <Zap className="w-4 h-4 text-amber-500" />
                Fast Verification
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2 lg:col-start-6 space-y-5">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              Platform
            </h3>
            <ul className="space-y-3.5">
              {[
                { name: "Services", href: "/services" },
                { name: "Resources", href: "/resources" },
                { name: "Guides", href: "/resources" },
                { name: "FAQ", href: "/faq" },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="group flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              Company
            </h3>
            <ul className="space-y-3.5">
              {[
                { name: "About Us", href: "/about" },
                { name: "Contact", href: "/contact" },
                ...(!isAuthenticated ? [{ name: "Sign In", href: "/auth/signin" }] : []),
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="group flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-foreground">
              Contact & Support
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground leading-relaxed">
                  Department of Geology and Mining<br />
                  Government of Uttar Pradesh
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href="mailto:howvaibhav@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  howvaibhav@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>© 2026 Mineral Track. All rights reserved.</span>
            <span className="hidden md:inline text-border">•</span>
            <span className="hidden md:inline">Operated under UP Minerals Rules, 2018</span>
          </div>
          
          <div className="flex gap-6 text-xs font-medium">
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
