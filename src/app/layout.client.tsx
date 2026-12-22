"use client";

import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { Toaster } from "@/components/ui/sonner";

/**
 * Deliberately lean shell. The old shell mounted a framer-motion scroll
 * progress spring, a pointer-aura with four springs following every
 * pointermove, and a React Query provider nothing queried — all of it
 * competing with scrolling on mid-range devices for decoration. Smooth
 * beats fancy (Asjad, 2026-12-22): native scroll, no springs.
 */
export default function RootLayoutClient({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <ChatWidget />
      <Toaster richColors position="top-right" />
    </>
  );
}
