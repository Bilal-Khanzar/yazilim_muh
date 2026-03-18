
from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse

from services.analyzer import analyze_statement


router = APIRouter(tags=["upload"])


@router.post("/upload")
async def upload_statement(file: UploadFile = File(...)) -> JSONResponse:
    filename = file.filename or ""
    if not filename.lower().endswith((".csv", ".xlsx", ".xls")):
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Please upload a CSV or Excel file.",
        )

    contents = await file.read()

    try:
        result = analyze_statement(contents=contents, filename=filename)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:  # pragma: no cover - generic safeguard
        raise HTTPException(status_code=500, detail="Failed to process file.") from exc

    return JSONResponse(content=result)

