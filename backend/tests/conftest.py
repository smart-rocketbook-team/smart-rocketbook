"""Shared test setup. pytest loads this file before the test files."""

import os

# Environment variables take priority over backend/.env, so basic tests need no .env file
# and never use the real database password, JWT secret, or R2 credentials.
os.environ.update(
    {
        "APP_NAME": "Smart Rocketbook Test API",
        "DB_NAME": "smart_rocketbook_test",
        "DB_PASSWORD": "test-only",
        "JWT_SECRET_KEY": "test-only-secret-not-used-anywhere-else",
        "R2_ACCOUNT_ID": "",
        "R2_ACCESS_KEY_ID": "",
        "R2_SECRET_ACCESS_KEY": "",
        "R2_BUCKET_NAME": "",
        "R2_ENDPOINT_URL": "",
        "OCR_API_KEY": "",
        "AI_API_KEY": "",
    }
)

import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture
def client():
    with TestClient(app) as test_client:
        yield test_client
