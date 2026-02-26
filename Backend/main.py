from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
import os

app = FastAPI()

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Your React app
    allow_methods=["*"],
    allow_headers=["*"],
)

# User model for signup
class User(BaseModel):
    name: str
    email: str
    password: str
    phone: str

# Read users from file
def get_users():
    if not os.path.exists("users.json"):
        return []
    with open("users.json", "r") as f:
        return json.load(f)

# Save users to file
def save_users(users):
    with open("users.json", "w") as f:
        json.dump(users, f, indent=4)

# SIGNUP - Save user to file
@app.post("/signup")
def signup(user: User):
    users = get_users()
    
    # Check if email exists
    for u in users:
        if u["email"] == user.email:
            raise HTTPException(status_code=400, detail="Email already exists")
    
    # Create new user
    new_user = {
        "id": len(users) + 1,
        "name": user.name,
        "email": user.email,
        "password": user.password,
        "phone": user.phone
    }
    
    users.append(new_user)
    save_users(users)
    
    return {"message": "Signup successful", "user": {"name": user.name, "email": user.email}}

# LOGIN - Check user from file
@app.post("/login")
def login(email: str, password: str):
    users = get_users()
    
    for user in users:
        if user["email"] == email and user["password"] == password:
            return {"message": "Login successful", "user_id": user["id"]}
    
    raise HTTPException(status_code=401, detail="Invalid email or password")

# GET ALL USERS (for testing)
@app.get("/users")
def get_all_users():
    users = get_users()
    # Remove passwords before sending
    for user in users:
        del user["password"]
    return users