from fastapi import APIRouter,HTTPException

from app.schemas.embedding_schema import EmbeddingRequest
from app.services.embedding_service import EmbeddingService
from app.visualization.dimensionality import project_to_3d

router = APIRouter()
embedding_service=EmbeddingService()


@router.post("/generate")
def generate_embeddings(request: EmbeddingRequest):
    texts=[text.strip() for text in request.texts]

    if any(not text for text in texts):
        raise HTTPException(status_code=400,detail="Empty text is not allowed")

    embeddings=embedding_service.generate_embeddings(texts)
    projection=project_to_3d(embeddings)

    items=[
        {
            "text":text,
            "vector":embeddings[i].tolist(),
            "coordinates":projection["coordinates"][i],
        }
        for i,text in enumerate(texts)
    ]

    return{
        "items":items,
        "dimensions":int(embeddings.shape[1]),
        "explained_variance":projection["explained_variance"],
    }

