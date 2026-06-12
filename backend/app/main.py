from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api.endpoints import predict, segment, risk, report

app = FastAPI(
    title="Research-Grade AI Dermatology Copilot API",
    version="1.0.0",
    description="Backend API for AI Dermatology Copilot",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for development
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "API is healthy"}

# Include routers
app.include_router(predict.router, prefix="/api/v1")
app.include_router(segment.router, prefix="/api/v1")
app.include_router(risk.router, prefix="/api/v1")
app.include_router(report.router, prefix="/api/v1")
