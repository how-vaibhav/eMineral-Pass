"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ThemeProvider } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

export default function DashboardAuthGuard({
  children,
}: {
  children: ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [shouldRedirect, setShouldRedirect] = useState(false);

  const LoadingContent = () => {
    const { effectiveTheme } = useTheme();
    const isDark = effectiveTheme === "dark";

    return (
      <ThemeProvider>
        <div
          className={`min-h-screen flex items-center justify-center transition-colors ${isDark ? "bg-slate-950" : "bg-white"}`}
        >
          <div
            className={`text-xl font-semibold flex flex-col items-center gap-4 ${isDark ? "text-slate-300" : "text-slate-700"}`}
          >
            <div className="w-12 h-12 rounded-full border-4 border-cyan-500 border-t-blue-600 animate-spin"></div>
            <span>Loading...</span>
          </div>
        </div>
      </ThemeProvider>
    );
  };

  const RedirectContent = () => {
    const { effectiveTheme } = useTheme();
    const isDark = effectiveTheme === "dark";

    return (
      <ThemeProvider>
        <div
          className={`min-h-screen flex items-center justify-center transition-colors ${isDark ? "bg-slate-950" : "bg-white"}`}
        >
          <div
            className={`text-xl font-semibold flex flex-col items-center gap-4 ${isDark ? "text-slate-300" : "text-slate-700"}`}
          >
            <div className="w-12 h-12 rounded-full border-4 border-cyan-500 border-t-blue-600 animate-spin"></div>
            <span>Redirecting...</span>
          </div>
        </div>
      </ThemeProvider>
    );
  };

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) setShouldRedirect(true);
  }, [isAuthenticated, isLoading]);

  useEffect(() => {
    if (shouldRedirect && !isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [shouldRedirect, isLoading, isAuthenticated, router]);

  if (isLoading) return <LoadingContent />;
  if (!isAuthenticated) return <RedirectContent />;

  return <ThemeProvider>{children}</ThemeProvider>;
}
