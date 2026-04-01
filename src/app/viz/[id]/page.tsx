import { notFound } from "next/navigation";
import SharedVizClient from "./SharedVizClient";

async function getVisualization(id: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/viz/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function SharedVizPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getVisualization(id);

  if (!data || !data.html) {
    notFound();
  }

  return <SharedVizClient html={data.html} createdAt={data.createdAt} shareId={id} />;
}
