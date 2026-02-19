from fastapi import FastAPI
from fastapi import FastAPI
from config.db import Base, engine
from routes.user import user

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(user)
