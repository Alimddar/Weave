from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    gemini_api_key: str
    vertex_project_id: str
    vertex_location: str
    pinecone_api_key: str
    pinecone_index_name: str
    spring_callback_url: str
    internal_service_token: str
    gcs_bucket_name: str

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    return Settings()
