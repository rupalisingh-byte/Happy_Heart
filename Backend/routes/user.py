from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from config.db import SessionLocal
from models.users import User
from schemas.user import User as UserSchema

user = APIRouter()

# DB session dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@user.get("/")
def read_users(db: Session = Depends(get_db)):
    return db.query(User).all()

@user.post("/register")
def create_user(data: UserSchema, db: Session = Depends(get_db)):
    user = User(**data.dict())
    db.add(user)
    db.commit()
    db.refresh(user)
    return user
