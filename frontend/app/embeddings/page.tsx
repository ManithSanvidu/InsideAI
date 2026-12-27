"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import EmbeddingScene from "../../src/components/EmbeddingScene";
import { generateEmbeddings, type EmbeddingResponse } from "../../src/lib/api";
import { Button } from "@/src/components/ui/Button";
import { Panel } from "@/src/components/ui/Panel";
import { Input } from "@/src/components/ui/Input";
import { Loader } from "@/src/components/ui/Loader";
import { listItemVariants, staggerContainer } from "@/src/lib/animations";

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
  const varianceKept = data
    ? ((data.explained_variance.reduce((a, b) => a + b, 0) * 100).toFixed(1))
    : "—";

  return (
    <main className="grid min-h-screen grid-cols-1 gap-4 bg-bg p-4 text-text lg:grid-cols-[280px_1fr_320px]">
      {/* Controls sidebar */}
      <section className="space-y-3">
        <Panel title="Embedding Explorer" padding="sm" className="h-fit">
          <Input
            label="Sentences (one per line)"
            multiline
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            error={!!error}
            helper={error || "Generate embeddings to explore the 3D space."}
          />
          <Button
            onClick={handleGenerate}
            disabled={loading}
            fullWidth
            className="mt-2"
          >
            {loading ? "Generating…" : "Generate embeddings"}
          </Button>
        </Panel>
      </section>

      {/* 3D scene */}
      <section className="rounded-xl border border-border bg-surface shadow-sm flex flex-col">
        <div className="flex-1 min-h-0">
          <EmbeddingScene
            items={data?.items ?? []}
            selected={selected}
            onSelect={setSelected}
          />
        </div>
        <div className="border-t border-border bg-surface/60 backdrop-blur px-4 py-2 text-xs text-text-muted">
          {data?.items.length ?? 0} points · {data?.dimensions ?? 0}D
        </div>
      </section>

      {/* Details */}
      <section className="space-y-3 text-sm">
        {data && current ? (
          <>
            <Panel title={current.text} padding="md">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">Dimensions</span>
                  <span className="font-mono text-text">{data.dimensions}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">PCA variance kept</span>
                  <span className="font-mono text-text">{varianceKept}%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">Selected vector (first 12)</span>
                </div>
                <div className="rounded bg-bg p-2 text-[10px] font-mono text-text-secondary break-all">
                  {current.vector.slice(0, 12).map((v) => v.toFixed(3)).join(", ")} …
                </div>
              </div>
            </Panel>

            <Panel title="Cosine similarity" padding="md">
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                className="space-y-1.5"
              >
                {data.items
                  .map((item, i) => ({ i, text: item.text, score: cosine(current.vector, item.vector) }))
                  .filter((r) => r.i !== selected)
                  .sort((a, b) => b.score - a.score)
                  .map((r) => (
                    <motion.li
                      key={r.i}
                      variants={listItemVariants}
                      custom={r.i}
                      className="flex items-center justify-between gap-2 p-1.5 rounded-md hover:bg-accent-muted transition-colors"
                    >
                      <span className="text-text">{r.text}</span>
                      <span className="font-mono text-xs text-text-secondary">{r.score.toFixed(3)}</span>
                    </motion.li>
                  ))}
              </motion.ul>
            </Panel>
          </>
        ) : (
          <Panel title="Get started" padding="md">
            <p className="text-text-secondary">
              Enter at least three sentences and generate embeddings to see them
              in 3D.
            </p>
          </Panel>
        )}
      </section>

      {loading && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur">
          <Loader size="32" color="accent" />
        </div>
      )}
    </main>
  );
}
