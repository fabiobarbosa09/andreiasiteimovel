import { AppShell } from "@/components/app-shell";

export default function PainelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AppShell>{children}</AppShell>;
}
