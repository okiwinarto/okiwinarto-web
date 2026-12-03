import React from "react";
import { getAllNotes } from "@/lib/notes";
import { NotesListClient } from "@/components/notes/NotesListClient";

export default function NotesPage() {
  const notes = getAllNotes();
  return <NotesListClient notes={notes} />;
}
