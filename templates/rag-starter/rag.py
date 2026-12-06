from collections import Counter
from dataclasses import dataclass
import math
from pathlib import Path
import re

TOKEN_RE = re.compile(r"[a-z0-9]+")


@dataclass
class Chunk:
    source: str
    text: str
    tf: dict[str, float]


def tokenize(text: str) -> list[str]:
    return TOKEN_RE.findall(text.lower())


def chunk_text(text: str, max_chars: int = 500, overlap: int = 80) -> list[str]:
    """Split text into overlapping chunks along paragraph/word boundaries."""
    cleaned = "\n".join(line.strip() for line in text.splitlines() if line.strip())
    if not cleaned:
        return []

    chunks: list[str] = []
    start = 0
    while start < len(cleaned):
        end = min(len(cleaned), start + max_chars)
        chunks.append(cleaned[start:end])
        if end == len(cleaned):
            break
        start = max(0, end - overlap)
    return chunks


class LocalRagIndex:
    """Zero-dependency TF-IDF cosine-similarity retriever over local docs/."""

    def __init__(self, docs_dir: Path) -> None:
        self.docs_dir = docs_dir
        self.chunks: list[Chunk] = []
        self.idf: dict[str, float] = {}
        self.rebuild()

    def rebuild(self) -> int:
        raw_chunks: list[tuple[str, str, list[str]]] = []
        if self.docs_dir.exists():
            for path in sorted(self.docs_dir.rglob("*")):
                if path.is_file() and path.suffix.lower() in {".md", ".txt"}:
                    content = path.read_text(encoding="utf-8", errors="ignore")
                    rel = str(path.relative_to(self.docs_dir))
                    for piece in chunk_text(content):
                        tokens = tokenize(piece)
                        if tokens:
                            raw_chunks.append((rel, piece, tokens))

        doc_freq: Counter[str] = Counter()
        for _, _, tokens in raw_chunks:
            doc_freq.update(set(tokens))

        total_docs = max(1, len(raw_chunks))
        self.idf = {
            term: math.log((1 + total_docs) / (1 + df)) + 1.0
            for term, df in doc_freq.items()
        }

        self.chunks = []
        for source, piece, tokens in raw_chunks:
            counts = Counter(tokens)
            length = len(tokens)
            tf = {term: count / length for term, count in counts.items()}
            self.chunks.append(Chunk(source=source, text=piece, tf=tf))

        return len(self.chunks)

    def search(self, query: str, top_k: int = 3) -> list[tuple[Chunk, float]]:
        q_tokens = tokenize(query)
        if not q_tokens or not self.chunks:
            return []

        q_counts = Counter(q_tokens)
        q_vec = {
            term: (count / len(q_tokens)) * self.idf.get(term, 1.0)
            for term, count in q_counts.items()
        }
        q_norm = math.sqrt(sum(v * v for v in q_vec.values())) or 1.0

        scored: list[tuple[Chunk, float]] = []
        for chunk in self.chunks:
            c_vec = {
                term: tf_val * self.idf.get(term, 1.0)
                for term, tf_val in chunk.tf.items()
            }
            c_norm = math.sqrt(sum(v * v for v in c_vec.values())) or 1.0
            dot = sum(q_vec[t] * c_vec.get(t, 0.0) for t in q_vec)
            score = dot / (q_norm * c_norm)
            if score > 0:
                scored.append((chunk, score))

        scored.sort(key=lambda item: item[1], reverse=True)
        return scored[:top_k]
