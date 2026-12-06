from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sentence_transformers import SentenceTransformer
from pydantic import BaseModel
import numpy as np
from sklearn.decomposition import PCA

app = FastAPI(title="InsideAI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = SentenceTransformer("all-MiniLM-L6-v2")


class EmbeddingRequest(BaseModel):
    texts: list[str]


@app.get("/")
def home():
    return {"message": "AI Visualization API is running"}


@app.post("/api/embeddings/generate")
def generate_embeddings(request: EmbeddingRequest):

    if len(request.texts) < 2:
        return {"error": "Provide at least two sentences"}

    embeddings = model.encode(request.texts)

    dimensions = min(3, len(request.texts), embeddings.shape[1])

    pca = PCA(n_components=dimensions)
    projected = pca.fit_transform(embeddings)

    if dimensions < 3:
        projected = np.pad(
            projected,
            ((0, 0), (0, 3 - dimensions))
        )

    results = []

    for i, text in enumerate(request.texts):
        results.append({
            "text": text,
            "vector": embeddings[i].tolist(),
            "coordinates": projected[i].tolist()
        })

    return {
        "model": "all-MiniLM-L6-v2",
        "dimensions": int(embeddings.shape[1]),
        "items": results
    }
