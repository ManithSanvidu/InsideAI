"use client";

import { useState } from "react";
import EmbeddingScene from "../../src/components/EmbeddingScene";
import { generateEmbeddings, type EmbeddingResponse } from "../../src/lib/api";

const SAMPLE = "Artificial Intelligence\nMachine Learning\nDeep Learning\nFootball\nCricket";

function cosine(a: number[], b: number[]) {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

export default function EmbeddingsPage() {
  const [input, setInput] = useState(SAMPLE);
  const [data, setData] = useState<EmbeddingResponse | null>(null);
  const [selected, setSelected] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    const texts = input.split("\n").map((t) => t.trim()).filter(Boolean);
    if (texts.length < 3) return setError("Enter at least 3 lines.");

    setLoading(true);
    setError("");
    try {
      setData(await generateEmbeddings(texts));
      setSelected(0);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const current = data?.items[selected];

  return (
    <main className="grid min-h-screen grid-cols-1 gap-4 bg-neutral-950 p-4 text-white lg:grid-cols-[280px_1fr_300px]">
      <section className="space-y-3">
        <h1 className="text-xl font-semibold">Embedding Explorer</h1>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={10}
          className="w-full rounded border border-neutral-700 bg-neutral-900 p-2"
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full rounded bg-indigo-600 py-2 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate embeddings"}
        </button>
        {error && <p className="text-sm text-red-400">{error}</p>}
      </section>

      <section className="h-[70vh] rounded border border-neutral-800 lg:h-auto">
        <EmbeddingScene items={data?.items ?? []} selected={selected} onSelect={setSelected} />
      </section>

      <section className="space-y-3 text-sm">
        {data && current ? (
          <>
            <h2 className="text-lg font-semibold">{current.text}</h2>
            <p>Dimensions: {data.dimensions}</p>
            <p>
              PCA variance kept:{" "}
              {(data.explained_variance.reduce((a, b) => a + b, 0) * 100).toFixed(1)}%
            </p>
            <p className="break-all font-mono text-xs text-neutral-400">
              {current.vector.slice(0, 12).map((v) => v.toFixed(3)).join(", ")} …
            </p>
            <h3 className="font-semibold">Cosine similarity</h3>
            {data.items
              .map((item, i) => ({ i, text: item.text, score: cosine(current.vector, item.vector) }))
              .filter((r) => r.i !== selected)
              .sort((a, b) => b.score - a.score)
              .map((r) => (
                <div key={r.i} className="flex justify-between gap-2">
                  <span>{r.text}</span>
                  <span>{r.score.toFixed(3)}</span>
                </div>
              ))}
          </>
        ) : (
          <p className="text-neutral-400">Generate embeddings to see details.</p>
        )}
      </section>
    </main>
  );
}