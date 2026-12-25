export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <nav className="border-b border-neutral-800 bg-neutral-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="rounded bg-indigo-600 px-2 py-0.5 text-xs font-bold tracking-wider">InsideAI</span>
              <span className="text-neutral-400 text-sm">Embedding Explorer</span>
            </div>
            <a
              href="/embeddings"
              className="rounded bg-indigo-600 px-4 py-2 text-sm font-semibold transition-colors hover:bg-indigo-500"
            >
              Go to Explorer
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            See what happens inside AI.
          </h1>
          <p className="mt-4 text-xl text-neutral-400 max-w-2xl mx-auto">
            An interactive AI visualization platform that reveals how artificial
            intelligence works internally — starting with vector embeddings in a
            real-time 3D space.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "384-dimensional embeddings",
              description:
                "Generate real sentence embeddings with all-MiniLM-L6-v2 and project them to 3D with PCA.",
            },
            {
              title: "Interactive 3D view",
              description:
                "Rotate, zoom and pan through the embedding space; click a point to inspect its vector.",
            },
            {
              title: "Similarity comparison",
              description:
                "Compare sentences by cosine similarity on the original vectors and see retained variance.",
            },
          ].map((feature) => (
            <div key={feature.title} className="rounded bg-neutral-900 p-6 border border-neutral-800">
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-neutral-400">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-center gap-3">
          <p className="text-neutral-400">
            Generate embeddings and explore them in 3D:
          </p>
          <a
            href="/embeddings"
            className="rounded bg-indigo-600 px-6 py-3 text-sm font-semibold transition-colors hover:bg-indigo-500"
          >
            Open Embedding Explorer →
          </a>
        </div>
      </main>
    </div>
  );
}
