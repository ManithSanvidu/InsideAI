
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function generateEmbeddings(texts: string[]) {
  const response = await fetch(
    `${API_URL}/api/embeddings/generate`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ texts }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to generate embeddings");
  }

  return response.json();
}
