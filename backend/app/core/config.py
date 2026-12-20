from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "CareerPilot"
    secret_key: str
    database_url: str = "sqlite:///./careerpilot.db"
    access_token_expire_minutes: int = 60
    gemini_api_key: str = ""

    class Config:
        env_file = ".env"


settings = Settings()