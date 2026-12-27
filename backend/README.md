# Smart Rocketbook Backend

Run these commands in PowerShell from the `backend/` folder, with the virtual environment active:

```powershell
.venv\Scripts\Activate.ps1
```

## Run the tests

```powershell
python -m pip install -r requirements-dev.txt
python -m pytest
```

`requirements-dev.txt` adds the test tools to the packages in `requirements.txt`. Install only `requirements.txt` on a production server.

The basic tests use dummy settings from `tests/conftest.py`. They do not need a `.env` file, PostgreSQL, or Cloudflare R2. Add new tests in `tests/`, in files named `test_*.py`.
