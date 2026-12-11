
from pathlib import Path
from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


BASE_DIR = Path(__file__).resolve().parent


class Settings(BaseSettings):

    APP_NAME: str = "SnapQuiz"
    APP_ENV: str = "development"

    SUPABASE_URL: str
    SUPABASE_PUBLISHABLE_KEY: str
    SUPABASE_SECRET_KEY: SecretStr

    FRONTEND_URL: str = "http://localhost:5173"

    # Gemini AI Configuration
    GEMINI_API_KEY: SecretStr | None = None
    GEMINI_MODEL: str = ""

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
