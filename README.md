# InsideAI

**See what happens inside AI.**

An interactive AI visualization platform that reveals how artificial intelligence works internally, exploring vector embeddings, neural networks, Transformers, LLMs, diffusion models, and multimodal content generation through real-time 2D and 3D visualizations.

> **Status:** early development. The first module, the Embedding Explorer, is in progress.

## Embedding Explorer

- Generate real 384-dimensional sentence embeddings with `all-MiniLM-L6-v2`
- View them in an interactive 3D space (PCA projection) with rotate, zoom and pan
- Select a point to inspect its vector values
- Compare sentences by cosine similarity, calculated on the original vectors
- See how much variance the 3D projection keeps

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | Next.js, TypeScript, Tailwind CSS, React Three Fiber, Drei |
| Backend | Python, FastAPI, Sentence Transformers, scikit-learn, PyTorch |

## Project structure

```
InsideAI/
├── frontend/
│   └── src/
│       ├── app/embeddings/page.tsx
│       ├── components/EmbeddingScene.tsx
│       └── lib/api.ts
├── backend/
│   ├── app/
│   │   ├── api/embeddings.py
│   │   ├── schemas/embedding_schema.py
│   │   ├── services/embedding_service.py
│   │   ├── visualization/dimensionality.py
│   │   └── main.py
│   └── requirements.txt
├── docs/
└── README.md
```

## Getting started

### Prerequisites

- Python 3.11
- Node.js LTS
- Git

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS / Linux
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs are served at `http://localhost:8000/docs`. The first start downloads the embedding model.

### Frontend

Create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Then run:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000/embeddings`.

## API

`POST /api/embeddings/generate`

Accepts 3 to 100 non-empty texts.

```json
{
  "texts": ["Machine Learning", "Deep Learning", "Football"]
}
```

The response has this shape (vectors shortened):

```json
{
  "items": [
    { "text": "Machine Learning", "vector": [0.01, -0.04], "coordinates": [0.42, -0.11, 0.03] }
  ],
  "dimensions": 384,
  "explained_variance": [0.6, 0.4, 0.0]
}
```

## Roadmap

- [ ] **Phase 1: Vector Embedding Explorer** (in progress; 2D view and UMAP still to add)
- [ ] **Phase 2: Transformer and LLM Explorer** (tokenization, attention, next-token probabilities)
- [ ] **Phase 3: Image Generation Explorer** (latent space, diffusion, denoising)
- [ ] **Phase 4: Multimodal AI Explorer** (text, image, audio and video representations)
- [ ] **Phase 5: AI Playground** (model comparison and experiments)