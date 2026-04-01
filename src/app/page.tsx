import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Flax Tools</h1>
        <p className="text-zinc-400 mb-8">A collection of productivity tools</p>
        <Link
          href="/meeting-viz"
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl font-medium transition-colors"
        >
          Meeting Visualizer →
        </Link>
      </div>
    </div>
  );
}
