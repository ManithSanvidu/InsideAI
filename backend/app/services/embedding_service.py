import re
from collections import Counter

import numpy as np


class EmbeddingService:
    """Deterministic embedding service.

    Builds character n-gram count vectors weighted by inverse document
    frequency, so similar texts produce similar vectors without downloading
    any external model.
    """

    def __init__(self, ngram: int = 3, max_features: int = 128) -> None:
        self.ngram = max(1, ngram)
        self.max_features = max(1, max_features)

    def _ngrams(self, text: str) -> list[str]:
        cleaned = re.sub(r"[^a-z0-9]+", " ", text.lower())
        return [
            cleaned[i : i + self.ngram]
            for i in range(max(0, len(cleaned) - self.ngram + 1))
        ]

    def generate_embeddings(self, texts: list[str]) -> np.ndarray:
        counts = [Counter(self._ngrams(text)) for text in texts]

        vocab: dict[str, int] = {}
        for counter in counts:
            for gram in counter:
                if gram not in vocab:
                    vocab[gram] = len(vocab)

        if len(vocab) > self.max_features:
            total = Counter()
            for counter in counts:
                total.update(counter)
            kept = [gram for gram, _ in total.most_common(self.max_features)]
            vocab = {gram: i for i, gram in enumerate(kept)}

        dim = max(len(vocab), 1)
        matrix = np.zeros((len(texts), dim), dtype=np.float32)
        for i, counter in enumerate(counts):
            for gram, count in counter.items():
                col = vocab.get(gram)
                if col is not None:
                    matrix[i, col] = count

        df = np.sum(matrix > 0, axis=0)
        idf = np.log((len(texts) + 1) / (df + 1)) + 1.0
        matrix = matrix * idf

        norms = np.linalg.norm(matrix, axis=1, keepdims=True)
        norms[norms == 0] = 1.0
        matrix = matrix / norms
        return matrix
