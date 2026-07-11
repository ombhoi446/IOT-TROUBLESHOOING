from pydantic_settings import BaseSettings
from typing import List
import os


class Settings(BaseSettings):
    # App
    APP_NAME: str = "IoT Assist AI"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False
    ENVIRONMENT: str = "development"

    # Security
    SECRET_KEY: str = "your-super-secret-key-change-in-production-min-32-chars"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # Database
    MONGODB_URL: str = "mongodb://localhost:27017"
    MONGODB_DB_NAME: str = "iot_assist_ai"

    # IBM Granite / Watsonx
    IBM_API_KEY: str = ""
    IBM_PROJECT_ID: str = ""
    IBM_WATSONX_URL: str = "https://us-south.ml.cloud.ibm.com"
    IBM_GRANITE_MODEL_ID: str = "ibm/granite-13b-instruct-v2"

    # IBM Langflow
    LANGFLOW_URL: str = "http://localhost:7860"
    LANGFLOW_API_KEY: str = ""
    LANGFLOW_FLOW_ID: str = ""

    # IBM Orchestrate
    ORCHESTRATE_URL: str = ""
    ORCHESTRATE_API_KEY: str = ""

    # FAISS
    FAISS_INDEX_PATH: str = "./vector_db/faiss_index"
    EMBEDDING_MODEL: str = "all-MiniLM-L6-v2"
    CHUNK_SIZE: int = 500
    CHUNK_OVERLAP: int = 50
    TOP_K_RESULTS: int = 5

    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
        "https://iot-assist-ai.vercel.app",
    ]

    # Redis (optional for caching)
    REDIS_URL: str = "redis://localhost:6379"

    # File Upload
    MAX_UPLOAD_SIZE_MB: int = 50
    ALLOWED_EXTENSIONS: List[str] = ["pdf", "txt", "docx", "md"]

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
