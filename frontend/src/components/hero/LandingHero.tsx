"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import { staggerContainer, listItemVariants, fadeUpVariants } from "@/src/lib/animations";
import ParticleNetwork from "./ParticleNetwork";

const features = [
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
] as const;

export function LandingHero() {
  return (
    <section className="relative min-h-[60vh] flex flex-col items-center justify-center overflow-hidden">
      <ParticleNetwork className="absolute inset-0 w-full h-full -z-10" />

      <div className="relative z-10 max-w-2xl px-4 text-center">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="show"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-accent shadow-sm"
        >
          InsideAI · AI Visualization Platform
        </motion.div>
        <motion.h1
          variants={fadeUpVariants}
          initial="hidden"
          animate="show"
          className="mb-4 text-4xl font-bold tracking-tight text-text sm:text-6xl"
        >
          See what happens inside AI.
        </motion.h1>
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          animate="show"
          className="mb-8 text-lg text-text-secondary max-w-lg mx-auto"
        >
          An interactive AI visualization platform that reveals how artificial
          intelligence works internally — starting with vector embeddings in a
          real-time 3D space.
        </motion.p>
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center justify-center gap-4"
        >
          <Button size="lg" asChild fullWidth={false}>
            <Link href="/embeddings" className="w-full lg:w-auto">
              Open Embedding Explorer
            </Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="relative z-10 mt-16 max-w-5xl mx-auto px-4"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.title}
            variants={listItemVariants}
            custom={features.indexOf(feature)}
            className="rounded-xl border border-border bg-surface p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-text">{feature.title}</h3>
            <p className="mt-2 text-sm text-text-secondary">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
