from fastapi import FastAPI

app = FastAPI(title="Sample FastAPI app")


@app.get("/healthz")
def healthcheck() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/")
def read_root() -> dict[str, str]:
    return {"message": "Hello from Dockerized FastAPI!"}
