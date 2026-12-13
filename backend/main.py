
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from config import settings
from database import check_database_connection
from security import get_current_user

from routes.notes import router as notes_router
from routes.quizzes import router as quizzes_router


app = FastAPI(
    title="SnapQuiz API",
    description="AI-powered Notes to Quiz platform",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to SnapQuiz API"
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "project": settings.APP_NAME,
    }


@app.get("/api/health/database")
def database_health():

    connected = check_database_connection()

    return JSONResponse(
        status_code=200 if connected else 503,
        content={
            "status": "healthy" if connected else "unhealthy",
            "database": "Supabase PostgreSQL",
            "connected": connected,
        },
    )


@app.get("/api/auth/me")
async def get_me(user: dict = Depends(get_current_user)):

    return {
        "authenticated": True,
        "user": {
            "id": user["id"],
            "email": user.get("email"),
            "full_name": (
                user.get("user_metadata") or {}
            ).get("full_name"),
        },
    }


# Register API routers

app.include_router(notes_router)
app.include_router(quizzes_router)
