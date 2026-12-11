from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str
    secret_key: str
    access_token_minutes: int = 30
    frontend_origin: str = "http://localhost:5173"
    cookie_secure: bool = False  # set True when deployed on HTTPS

    class Config:
        env_file = ".env"


settings = Settings()
