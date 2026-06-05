from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    OPENROUTER_API_KEY: str = ""
    OPENROUTER_MODEL: str = "openai/gpt-3.5-turbo"
    MONGODB_URI: str = ""

    class Config:
        env_file = ".env"

settings = Settings()
