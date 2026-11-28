"""CVX-API-001 | FastAPI starter."""
from __future__ import annotations
import uuid
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    cors_origins: list[str] = []          # e.g. CORS_ORIGINS='["https://app.example.com"]'
    app_name: str = "cvx-api"

settings = Settings()
app = FastAPI(title=settings.app_name)
app.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_methods=["GET", "POST"], allow_headers=["Content-Type", "Authorization"])

@app.middleware("http")
async def request_id(request: Request, call_next):
    rid = request.headers.get("x-request-id") or uuid.uuid4().hex
    response = await call_next(request)
    response.headers["x-request-id"] = rid
    return response

@app.exception_handler(HTTPException)
async def http_exc(_: Request, e: HTTPException):
    return JSONResponse({"error": {"code": e.status_code, "message": e.detail}}, status_code=e.status_code)

@app.exception_handler(RequestValidationError)
async def val_exc(_: Request, e: RequestValidationError):
    return JSONResponse({"error": {"code": 422, "message": "Validation failed", "details": e.errors()}}, status_code=422)

class ItemIn(BaseModel):
    name: str = Field(min_length=1, max_length=100)

_DB: list[dict] = []

@app.get("/healthz")
def health() -> dict:
    return {"status": "ok"}

@app.get("/items")
def list_items(page: int = Query(1, ge=1), size: int = Query(10, ge=1, le=100)) -> dict:
    start = (page - 1) * size
    return {"items": _DB[start:start + size], "page": page, "size": size, "total": len(_DB)}

@app.post("/items", status_code=201)
def create_item(item: ItemIn) -> dict:
    rec = {"id": len(_DB) + 1, "name": item.name}
    _DB.append(rec)
    return rec
