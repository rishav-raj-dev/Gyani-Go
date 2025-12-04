import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { TopHUD } from "@/components/layout/top-hud";
import { AuthGuard } from "@/components/auth/auth-guard";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GGFN - Fun Learning for Kids",
  description: "A fun, colorful educational gaming platform for kids.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} antialiased bg-background text-foreground overflow-x-hidden`}>
        <AuthGuard>
          <div className="flex min-h-screen pb-16 md:pb-0">
            <Sidebar />
            <main className="flex-1 md:ml-64 relative transition-all duration-300">
              <TopHUD />
              <div className="p-4 md:p-8">
                {children}
              </div>
            </main>
            <MobileNav />
          </div>
        </AuthGuard>
      </body>
    </html>
  );
}
