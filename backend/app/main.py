from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.embeddings import router as embedding_router

app=FastAPI(
    title="InsideAI API",
    description="AI Visualization and Exploration Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    embedding_router,
    prefix="/api/embeddings",
    tags=["Embeddings"]
)

@app.get("/")
def root():
    return {
        "message": "Welcome to InsideAI",
        "status": "running"
    }