from fastapi import APIRouter

router = APIRouter(
    prefix="/embeddings",
    tags=["Embeddings"]
)


@router.get("/")
def get_embeddings():
    return {
        "message": "InsideAI Embeddings API is working"
    }