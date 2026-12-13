// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"use client";

import { usePathname } from "next/navigation";
import { DocsShell } from "@/components/docs-shell";

export function DocsFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <DocsShell pathname={pathname}>{children}</DocsShell>;
}
