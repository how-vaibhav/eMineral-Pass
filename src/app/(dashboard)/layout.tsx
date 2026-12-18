import type { Metadata } from "next";
import type { ReactNode } from "react";
import DashboardAuthGuard from "./dashboard-auth-guard";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <DashboardAuthGuard>{children}</DashboardAuthGuard>;
}
