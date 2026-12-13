// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { DocsFrame } from "@/components/docs-frame";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsFrame>{children}</DocsFrame>;
}
