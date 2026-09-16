"use client";

import React, { memo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { Menu, X, Sun, Moon, LogOut } from "lucide-react";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";

function DashboardNavbarComponent() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { user, signOut, isAuthenticated } = useAuth();
  const { effectiveTheme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Sign out failed:", error);
    } finally {
      setMobileMenuOpen(false);
      window.location.href = "/";
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent"
          >
            <div className="w-8 h-8 bg-linear-to-br from-cyan-500 to-blue-600 rounded-lg" />
            <TextGenerateEffect words="eForm-C" duration={0.9} filter={false} />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated && (
              <>
                <Link
                  href="/form"
                  className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition"
                >
                  <TextGenerateEffect
                    words="New Form"
                    duration={0.8}
                    filter={false}
                  />
                </Link>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition"
                >
                  <TextGenerateEffect
                    words="Dashboard"
                    duration={0.8}
                    filter={false}
                  />
                </Link>
              </>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200"
              title={`Switch to ${effectiveTheme === "dark" ? "light" : "dark"} mode`}
              aria-label="Toggle theme"
            >
              {effectiveTheme === "dark" ? (
                <Sun className="w-5 h-5 text-yellow-500 transition-transform" />
              ) : (
                <Moon className="w-5 h-5 text-slate-400 transition-transform" />
              )}
            </button>

            {/* User Menu */}
            {isAuthenticated && user ? (
              <div className="flex items-center gap-4 pl-4 border-l border-border/50">
                <span className="text-sm font-medium text-foreground max-w-[150px] truncate">
                  {user.user_metadata?.full_name || user.email}
                </span>
                <button
                  onClick={handleSignOut}
                  className="p-2 rounded-lg bg-red-100/50 dark:bg-red-900/30 hover:bg-red-200/70 dark:hover:bg-red-900/50 border border-red-200 dark:border-red-800 transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4 text-red-600 dark:text-red-400" />
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="text-sm font-medium text-white bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 px-4 py-2 rounded-lg transition"
              >
                <TextGenerateEffect
                  words="Sign In"
                  duration={0.8}
                  filter={false}
                />
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {/* Theme Toggle (Mobile) */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200"
              title={`Switch to ${effectiveTheme === "dark" ? "light" : "dark"} mode`}
              aria-label="Toggle theme"
            >
              {effectiveTheme === "dark" ? (
                <Sun className="w-5 h-5 text-yellow-500 transition-transform" />
              ) : (
                <Moon className="w-5 h-5 text-slate-400 transition-transform" />
              )}
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-600 dark:text-slate-400" />
              ) : (
                <Menu className="w-6 h-6 text-slate-600 dark:text-slate-400" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
              transition={{ duration: 0.2 }}
              className={`md:hidden absolute top-[72px] left-4 right-4 z-40 rounded-2xl shadow-2xl overflow-hidden ${
                effectiveTheme === "dark"
                  ? "bg-slate-900/95 border border-slate-800/80 backdrop-blur-xl shadow-black/50"
                  : "bg-white/95 border border-slate-200/80 backdrop-blur-xl shadow-slate-200/50"
              }`}
            >
              <div className="p-5 space-y-4">
                {isAuthenticated && (
                  <div className="space-y-2">
                    <Link
                      href="/form"
                      className={`flex items-center gap-3 p-3 rounded-xl font-medium transition-colors ${
                        effectiveTheme === "dark"
                          ? "text-slate-200 hover:bg-slate-800"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                      </div>
                      New eForm-C
                    </Link>
                    <Link
                      href="/dashboard"
                      className={`flex items-center gap-3 p-3 rounded-xl font-medium transition-colors ${
                        effectiveTheme === "dark"
                          ? "text-slate-200 hover:bg-slate-800"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                      </div>
                      Dashboard
                    </Link>
                  </div>
                )}

                {isAuthenticated && user ? (
                  <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <div className={`flex items-center gap-3 p-3 rounded-xl ${effectiveTheme === "dark" ? "bg-slate-800/50" : "bg-slate-50"}`}>
                      <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                        {(user.user_metadata?.full_name || user.email || "U")[0].toUpperCase()}
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className={`text-sm font-semibold truncate ${effectiveTheme === "dark" ? "text-slate-200" : "text-slate-800"}`}>
                          {user.user_metadata?.full_name || "User"}
                        </p>
                        <p className={`text-xs truncate ${effectiveTheme === "dark" ? "text-slate-400" : "text-slate-500"}`}>
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleSignOut}
                      className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        effectiveTheme === "dark"
                          ? "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                          : "bg-red-50 text-red-600 hover:bg-red-100"
                      }`}
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth/login"
                    className="flex items-center justify-center w-full px-4 py-3 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

export const DashboardNavbar = memo(DashboardNavbarComponent);
