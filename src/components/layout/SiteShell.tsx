"use client";

import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CommandTerminal } from "@/components/interactive/CommandTerminal";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Navbar />
      <CommandTerminal />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
