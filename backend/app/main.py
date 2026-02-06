from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Financial Health Assessment Platform",
    description="AI-powered financial health assessment for SMEs",
    version="0.1.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specific origins should be used
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.api import upload
app.include_router(upload.router, prefix="/api/v1", tags=["uploads"])

@app.get("/")
async def root():
    return {"message": "Financial Health Assessment Platform API is running"}

@app.get("/health")
async def health_check():
    return {"status": "ok"}
