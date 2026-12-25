const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export interface EmbeddingItem {
  text: string;
  vector: number[];
  coordinates: [number, number, number];
}

export interface EmbeddingResponse {
  items: EmbeddingItem[];
  dimensions: number;
  explained_variance: number[];
}

export async function generateEmbeddings(texts: string[]): Promise<EmbeddingResponse> {
  const response = await fetch(`${API_URL}/api/embeddings/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ texts }),
  });

  if (!response.ok) throw new Error("Unable to generate embeddings");
  return response.json();
}