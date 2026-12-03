import React from "react";
import { getAllNotes } from "@/lib/notes";
import { HomeClient } from "@/components/home/HomeClient";

export default function HomePage() {
  const notes = getAllNotes().slice(0, 2);
  return <HomeClient notes={notes} />;
}
