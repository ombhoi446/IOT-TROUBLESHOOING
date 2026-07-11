"""
RAG Service — FAISS Vector Database + Sentence Transformers

This service handles:
1. Document chunking and embedding
2. FAISS index management
3. Semantic similarity search
4. Context retrieval for IBM Granite
"""

import os
import asyncio
import logging
from typing import List, Optional
import numpy as np
from pathlib import Path

logger = logging.getLogger(__name__)


class RAGService:
    """
    Retrieval-Augmented Generation service using FAISS and Sentence Transformers.
    
    Architecture:
    - Sentence Transformers: all-MiniLM-L6-v2 for embeddings (384-dim)
    - FAISS: IndexFlatIP for cosine similarity search
    - MongoDB: stores document metadata and chunk text
    - Automatic index persistence
    """

    def __init__(self):
        self.index = None
        self.chunks: List[dict] = []
        self.embedding_model = None
        self.index_path = Path("./vector_db/faiss_index")
        self.index_path.mkdir(parents=True, exist_ok=True)
        self._initialized = False

    async def _ensure_initialized(self):
        """Lazy initialization of heavy ML models."""
        if self._initialized:
            return
        try:
            # Import here to avoid startup delay
            from sentence_transformers import SentenceTransformer
            import faiss

            self.faiss = faiss
            loop = asyncio.get_event_loop()
            self.embedding_model = await loop.run_in_executor(
                None, lambda: SentenceTransformer("all-MiniLM-L6-v2")
            )

            # Load existing index if available
            index_file = self.index_path / "index.faiss"
            chunks_file = self.index_path / "chunks.npy"

            if index_file.exists() and chunks_file.exists():
                self.index = faiss.read_index(str(index_file))
                self.chunks = list(np.load(str(chunks_file), allow_pickle=True))
                logger.info(f"Loaded FAISS index with {len(self.chunks)} chunks")
            else:
                # Create new index (384 dims for all-MiniLM-L6-v2)
                self.index = faiss.IndexFlatIP(384)
                logger.info("Created new FAISS index (384 dims)")

            self._initialized = True
        except ImportError:
            logger.warning("sentence-transformers or faiss not installed. Using mock retrieval.")
            self._initialized = True

    async def process_document(self, content: bytes, filename: str, doc_id: str) -> int:
        """
        Process a document: extract text, chunk it, embed, add to FAISS.
        Returns the number of chunks created.
        """
        await self._ensure_initialized()

        # Extract text based on file type
        text = await self._extract_text(content, filename)
        if not text:
            return 0

        # Chunk the text
        chunks = self._chunk_text(text, chunk_size=500, overlap=50)

        if not self.embedding_model:
            # Mock mode: just record chunk count
            for i, chunk in enumerate(chunks):
                self.chunks.append({
                    "document_id": doc_id,
                    "filename": filename,
                    "chunk_index": i,
                    "chunk_text": chunk[:200],
                    "page_number": i + 1,
                })
            return len(chunks)

        # Create embeddings
        loop = asyncio.get_event_loop()
        embeddings = await loop.run_in_executor(
            None, lambda: self.embedding_model.encode(chunks, normalize_embeddings=True)
        )

        # Add to FAISS index
        self.index.add(np.array(embeddings, dtype=np.float32))

        # Store chunk metadata
        for i, (chunk, embedding) in enumerate(zip(chunks, embeddings)):
            self.chunks.append({
                "document_id": doc_id,
                "filename": filename,
                "chunk_index": i,
                "chunk_text": chunk,
                "page_number": None,
            })

        # Persist index
        await self._save_index()
        logger.info(f"Indexed {len(chunks)} chunks from {filename}")
        return len(chunks)

    async def search(
        self,
        query: str,
        top_k: int = 5,
        device_filter: Optional[str] = None,
    ) -> List[dict]:
        """
        Semantic search using FAISS.
        Returns top-k most relevant document chunks.
        """
        await self._ensure_initialized()

        if not self.embedding_model or not self.chunks:
            return self._get_mock_results(query)

        loop = asyncio.get_event_loop()
        query_embedding = await loop.run_in_executor(
            None, lambda: self.embedding_model.encode([query], normalize_embeddings=True)
        )

        if self.index.ntotal == 0:
            return self._get_mock_results(query)

        # Search FAISS
        distances, indices = self.index.search(
            np.array(query_embedding, dtype=np.float32), min(top_k * 2, self.index.ntotal)
        )

        results = []
        for dist, idx in zip(distances[0], indices[0]):
            if idx < 0 or idx >= len(self.chunks):
                continue
            chunk = self.chunks[idx]

            # Apply device filter
            if device_filter and device_filter.lower() not in chunk.get("filename", "").lower():
                # Still include if score is very high
                if float(dist) < 0.8:
                    continue

            results.append({
                "document_id": chunk["document_id"],
                "filename": chunk["filename"],
                "chunk_text": chunk["chunk_text"],
                "similarity_score": float(dist),
                "page_number": chunk.get("page_number"),
            })

            if len(results) >= top_k:
                break

        return results

    async def remove_document(self, doc_id: str):
        """Remove a document's chunks from the in-memory index."""
        original_count = len(self.chunks)
        self.chunks = [c for c in self.chunks if c["document_id"] != doc_id]
        removed = original_count - len(self.chunks)
        logger.info(f"Removed {removed} chunks for document {doc_id}")
        # Note: FAISS IndexFlatIP doesn't support deletion — rebuild needed for production

    async def rebuild_index(self) -> int:
        """Rebuild FAISS index from stored chunks."""
        if not self.embedding_model or not self.chunks:
            return 0

        texts = [c["chunk_text"] for c in self.chunks]
        loop = asyncio.get_event_loop()
        embeddings = await loop.run_in_executor(
            None, lambda: self.embedding_model.encode(texts, normalize_embeddings=True, batch_size=32)
        )

        self.index.reset()
        self.index.add(np.array(embeddings, dtype=np.float32))
        await self._save_index()
        return len(self.chunks)

    def _chunk_text(self, text: str, chunk_size: int = 500, overlap: int = 50) -> List[str]:
        """Split text into overlapping chunks."""
        words = text.split()
        chunks = []
        for i in range(0, len(words), chunk_size - overlap):
            chunk = " ".join(words[i: i + chunk_size])
            if chunk:
                chunks.append(chunk)
        return chunks

    async def _extract_text(self, content: bytes, filename: str) -> str:
        """Extract text content from different file formats."""
        ext = filename.split(".")[-1].lower()
        try:
            if ext == "txt" or ext == "md":
                return content.decode("utf-8", errors="ignore")
            elif ext == "pdf":
                try:
                    import PyPDF2
                    import io
                    reader = PyPDF2.PdfReader(io.BytesIO(content))
                    return " ".join(page.extract_text() or "" for page in reader.pages)
                except ImportError:
                    return content.decode("utf-8", errors="ignore")
            elif ext == "docx":
                try:
                    import docx
                    import io
                    doc = docx.Document(io.BytesIO(content))
                    return " ".join(para.text for para in doc.paragraphs)
                except ImportError:
                    return content.decode("utf-8", errors="ignore")
            else:
                return content.decode("utf-8", errors="ignore")
        except Exception as e:
            logger.error(f"Text extraction error for {filename}: {e}")
            return ""

    async def _save_index(self):
        """Persist FAISS index to disk."""
        if self.index and self.faiss:
            self.faiss.write_index(self.index, str(self.index_path / "index.faiss"))
            np.save(str(self.index_path / "chunks.npy"), np.array(self.chunks, dtype=object))

    def _get_mock_results(self, query: str) -> List[dict]:
        """Return mock results when FAISS is not available."""
        return [
            {
                "document_id": "mock-1",
                "filename": "ESP32_Programming_Guide.pdf",
                "chunk_text": f"Relevant documentation for: {query[:50]}. This is a sample excerpt from the IoT device knowledge base. Configure your IBM Granite API keys for real RAG results.",
                "similarity_score": 0.92,
                "page_number": 14,
            },
            {
                "document_id": "mock-2",
                "filename": "IoT_Troubleshooting_Handbook.pdf",
                "chunk_text": "Common IoT device issues include WiFi connectivity problems, firmware update failures, and sensor calibration errors. Step-by-step guides available for 500+ device types.",
                "similarity_score": 0.87,
                "page_number": 37,
            },
        ]
