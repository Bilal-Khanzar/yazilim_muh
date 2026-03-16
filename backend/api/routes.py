"""
FastAPI route definitions.
POST /api/upload  — accepts CSV/XLSX, returns analysis JSON
GET  /api/health  — health check
"""

from fastapi import APIRouter, File, UploadFile, HTTPException
from services.parser import parse_statement
from services.analyzer import analyze

router = APIRouter(prefix="/api")


@router.get("/health")
async def health():
    """Simple health check endpoint."""
    return {"status": "ok"}


@router.post("/upload")
async def upload_statement(file: UploadFile = File(...)):
    """
    Accept a bank statement file (CSV or XLSX), parse and analyse it,
    then return a structured JSON response for the frontend dashboard.
    """
    filename = file.filename or ""

    # Validate file type
    if not filename.endswith((".csv", ".xlsx", ".xls")):
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Please upload a CSV or Excel (.xlsx) file.",
        )

    # Read file bytes
    contents = await file.read()
    if len(contents) == 0:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    try:
        df = parse_statement(contents, filename)
    except Exception as exc:
        raise HTTPException(
            status_code=422,
            detail=f"Could not parse file: {str(exc)}",
        )

    if df.empty:
        raise HTTPException(
            status_code=422,
            detail="No valid transactions found. Make sure the file has date, description, and amount columns.",
        )

    result = analyze(df)
    return result
