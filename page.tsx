import Link from "next/link";

const categories = [
  { name: "Image", icon: "🖼️", href: "/tools" },
  { name: "Video", icon: "🎬", href: "/tools" },
  { name: "Audio", icon: "🎵", href: "/tools" },
  { name: "PDF", icon: "📄", href: "/tools" },
];

const aiTools = [
  {
    name: "Background remover",
    description: "Remove the background from any image, right in your browser.",
    href: "/tools/background-remover",
    live: true,
  },
  {
    name: "Transcription",
    description: "Turn audio into text.",
    href: "/tools/transcription",
    live: true,
  },
  {
    name: "Image upscaler",
    description: "Sharpen and enlarge low-resolution images.",
    href: "/tools",
    live: false,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="max-w-3xl mx-auto pt-24 pb-16 px-6 text-center">
        <h1 className="text-3xl font-medium tracking-tight text-neutral-900">
          everything<span className="text-blue-600">tools</span>
        </h1>
        <p className="mt-3 text-neutral-500 text-base">
          Every tool you need, powered by AI. Free, fast, no sign-up.
        </p>
      </section>

      <section className="max-w-3xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="border border-neutral-200 rounded-xl p-5 text-center hover:border-neutral-400 transition-colors"
            >
              <div className="text-2xl mb-2">{c.icon}</div>
              <div className="text-sm font-medium text-neutral-800">{c.name}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 pb-24">
        <h2 className="text-sm font-medium text-neutral-500 mb-3">Featured AI tools</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {aiTools.map((t) => (
            <Link
              key={t.name}
              href={t.href}
              className={`rounded-xl p-4 border transition-colors ${
                t.live
                  ? "border-blue-300 hover:border-blue-500"
                  : "border-neutral-200 opacity-60 pointer-events-none"
              }`}
            >
              <span className="inline-block text-xs font-medium text-blue-700 bg-blue-50 rounded-md px-2 py-0.5 mb-2">
                {t.live ? "AI · Live" : "AI · Coming soon"}
              </span>
              <div className="text-sm font-medium text-neutral-900">{t.name}</div>
              <div className="text-xs text-neutral-500 mt-1">{t.description}</div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
