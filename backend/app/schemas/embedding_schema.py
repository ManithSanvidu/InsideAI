from pydantic import BaseModel, Field


class EmbeddingRequest(BaseModel):
    """Request body for generating embeddings from a list of texts."""

    texts: list[str] = Field(
        min_length=1,
        description="Texts to embed",
    )

    model_config = {
        "json_schema_extra": {
            "example": {
                "texts": [
                    "Artificial Intelligence",
                    "Machine Learning",
                    "Deep Learning",
                ]
            }
        }
    }
