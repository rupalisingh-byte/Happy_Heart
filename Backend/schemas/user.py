from pydantic import BaseModel

class User(BaseModel):
    Name: str
    Email: str
    Password: str

    class Config:
        orm_mode = True
