from fastapi import APIRouter, HTTPException, Depends, UploadFile, File, Form
from typing import List, Optional
from bson import ObjectId
from datetime import datetime
from schemas.schemas import SearchResponse, SearchResult
from authentication.auth_handler import get_current_user, get_admin_user
from database.connection import get_db
from services.rag_service import RAGService
import logging
import os

logger = logging.getLogger(__name__)
router = APIRouter()
rag_service = RAGService()


@router.post("/upload-document")
async def upload_document(
    file: UploadFile = File(...),
    document_type: str = Form(default="manual"),
    device_category: Optional[str] = Form(default=None),
    tags: str = Form(default=""),
    current_user=Depends(get_admin_user),
    db=Depends(get_db),
):
    """
    Upload a document to the knowledge base.
    Automatically chunks, embeds, and indexes in FAISS.
    """
    allowed = ["pdf", "txt", "docx", "md"]
    extension = file.filename.split(".")[-1].lower()
    if extension not in allowed:
        raise HTTPException(400, detail=f"File type .{extension} not allowed. Use: {allowed}")

    if file.size and file.size > 50 * 1024 * 1024:  # 50MB
        raise HTTPException(400, detail="File too large (max 50MB)")

    content = await file.read()

    # Save metadata to DB
    doc_id = str(ObjectId())
    doc_meta = {
        "_id": doc_id,
        "filename": file.filename,
        "document_type": document_type,
        "device_category": device_category,
        "tags": [t.strip() for t in tags.split(",") if t.strip()],
        "file_size": len(content),
        "status": "processing",
        "chunk_count": 0,
        "uploaded_by": current_user["_id"],
        "created_at": datetime.utcnow(),
    }
    await db.documents.insert_one(doc_meta)

    try:
        # Process and vectorize
        chunk_count = await rag_service.process_document(content, file.filename, doc_id)
        await db.documents.update_one(
            {"_id": doc_id},
            {"$set": {"status": "ready", "chunk_count": chunk_count}}
        )
        return {"document_id": doc_id, "filename": file.filename, "chunks": chunk_count, "status": "ready"}
    except Exception as e:
        await db.documents.update_one({"_id": doc_id}, {"$set": {"status": "failed", "error": str(e)}})
        raise HTTPException(500, detail=f"Processing failed: {str(e)}")


@router.get("/documents")
async def get_documents(
    skip: int = 0,
    limit: int = 20,
    db=Depends(get_db),
):
    """List all knowledge base documents."""
    docs = await db.documents.find({}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    total = await db.documents.count_documents({})
    return {
        "documents": [
            {
                "id": d["_id"],
                "filename": d["filename"],
                "document_type": d["document_type"],
                "device_category": d.get("device_category"),
                "tags": d.get("tags", []),
                "chunk_count": d.get("chunk_count", 0),
                "status": d.get("status"),
                "created_at": d["created_at"].isoformat(),
            }
            for d in docs
        ],
        "total": total,
    }


@router.delete("/documents/{doc_id}")
async def delete_document(
    doc_id: str,
    current_user=Depends(get_admin_user),
    db=Depends(get_db),
):
    """Delete a document and its embeddings from FAISS."""
    doc = await db.documents.find_one({"_id": doc_id})
    if not doc:
        raise HTTPException(404, detail="Document not found")

    await rag_service.remove_document(doc_id)
    await db.documents.delete_one({"_id": doc_id})
    await db.embeddings.delete_many({"document_id": doc_id})

    return {"message": f"Document '{doc['filename']}' deleted"}


@router.post("/vectorize")
async def vectorize_all(
    current_user=Depends(get_admin_user),
    db=Depends(get_db),
):
    """Re-vectorize all documents in the knowledge base."""
    count = await rag_service.rebuild_index()
    return {"message": f"Re-vectorized {count} document chunks"}


@router.get("/search", response_model=SearchResponse)
async def search_knowledge_base(q: str, top_k: int = 5, device_filter: Optional[str] = None):
    """Semantic search the knowledge base using FAISS."""
    if len(q) < 3:
        raise HTTPException(400, detail="Query must be at least 3 characters")

    results = await rag_service.search(query=q, top_k=top_k, device_filter=device_filter)
    return SearchResponse(
        query=q,
        results=[SearchResult(**r) for r in results],
        total_results=len(results),
    )
