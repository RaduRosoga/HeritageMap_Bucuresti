import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NavBar } from "@/components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "HeritageMap Bucuresti",
  description:
    "Aplicatie web pentru administrarea si promovarea obiectivelor istorice din centrul Bucurestiului."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ro">
      <body>
        <NavBar />
        <main>{children}</main>
      </body>
    </html>
  );
}
