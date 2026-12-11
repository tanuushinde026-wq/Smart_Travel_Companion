from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.api import auth
from app.core.config import settings
from app.core.database import Base, engine
from app.models import user  # noqa: F401  (registers the table)

# Phase 1 shortcut: create tables on start. Move to Alembic migrations next.
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Travel Companion API")
app.state.limiter = auth.limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],  # your own frontend only
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(auth.router)


@app.get("/health")
def health():
    return {"status": "ok"}
