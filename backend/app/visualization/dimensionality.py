import numpy as np


def project_to_3d(embeddings: np.ndarray) -> dict:
    """Project embeddings to 3 dimensions with PCA (SVD)."""
    X = np.asarray(embeddings, dtype=np.float64)
    if X.ndim == 1:
        X = X.reshape(1, -1)

    X = X - X.mean(axis=0, keepdims=True)

    n_components = min(3, X.shape[1])
    _, s, vt = np.linalg.svd(X, full_matrices=False)
    components = vt[:n_components]

    coordinates = X @ components.T

    variance = s ** 2
    total = variance.sum()
    if total > 0:
        explained_variance = (variance[:n_components] / total).tolist()
    else:
        explained_variance = [0.0] * n_components

    return {
        "coordinates": coordinates.tolist(),
        "explained_variance": explained_variance,
    }
