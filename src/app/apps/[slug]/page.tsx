import React from "react";
import { notFound } from "next/navigation";
import { APPS_DATA, getAppBySlug } from "@/data/apps";
import { AppCaseStudyClient } from "@/components/apps/AppCaseStudyClient";

export function generateStaticParams() {
  return APPS_DATA.map((app) => ({ slug: app.slug }));
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);
  if (!app) notFound();

  return <AppCaseStudyClient app={app} />;
}
