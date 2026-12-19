import type { Metadata } from "next";
import Link from 'next/link';
import "./globals.css";


const PAGE_TITLE = "Tasks App";

export const metadata: Metadata = {
  title: { default: PAGE_TITLE, template: `%s | ${PAGE_TITLE}` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className="grid gap-y-4 bg-gray-200" suppressHydrationWarning>
        <header className="fixed top-0 right-0 left-0 border-b text-center py-2 shadow-xl" >
          <Link href="/" className="text-2xl font-bold">Tasks App</Link>
        </header>
        <main className="mt-24 flex mb-14 justify-center">{children}</main>
        <footer className="text-center">
          <div className="text-sm">
            Projeto desenvolvido durante o curso Fudamentos de Front-End com React
          </div>
          <div className="text-xs">
            por Valdir Nascimento (2026)
          </div>
        </footer>
      </body>
    </html>
  );
}
