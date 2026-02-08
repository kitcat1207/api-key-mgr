from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from datetime import datetime, timedelta, timezone
from jose import JWTError, jwt
from passlib.context import CryptContext
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import models, schemas, database
from typing import List
import os

# Create tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="API Key Manager", version="1.0.0")

# CORS middleware - 允许所有来源（生产环境建议限制）
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security configuration
SECRET_KEY = "your-secret-key-here-change-in-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# Default admin credentials (in production, use hashed passwords in DB)
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "admin@123"

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    if username != ADMIN_USERNAME:
        raise credentials_exception
    return username

# Authentication endpoints
@app.post("/api/login", response_model=schemas.LoginResponse)
async def login(credentials: schemas.LoginRequest):
    if credentials.username != ADMIN_USERNAME or credentials.password != ADMIN_PASSWORD:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": credentials.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/token")
async def login_form(form_data: OAuth2PasswordRequestForm = Depends()):
    if form_data.username != ADMIN_USERNAME or form_data.password != ADMIN_PASSWORD:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": form_data.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

# API Key CRUD endpoints
@app.get("/api/keys", response_model=List[schemas.APIKeyResponse])
async def get_api_keys(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(database.get_db),
    current_user: str = Depends(get_current_user)
):
    keys = db.query(models.APIKey).offset(skip).limit(limit).all()
    
    # Update is_active status based on expiration_date
    now = datetime.now(timezone.utc)
    for key in keys:
        if key.expiration_date:
            # Make naive datetime timezone-aware for comparison
            exp_date = key.expiration_date.replace(tzinfo=timezone.utc)
            if exp_date < now:
                key.is_active = False
    
    return keys

@app.get("/api/keys/{key_id}", response_model=schemas.APIKeyResponse)
async def get_api_key(
    key_id: int,
    db: Session = Depends(database.get_db),
    current_user: str = Depends(get_current_user)
):
    key = db.query(models.APIKey).filter(models.APIKey.id == key_id).first()
    if key is None:
        raise HTTPException(status_code=404, detail="API Key not found")

    # Update is_active status
    if key.expiration_date:
        now = datetime.now(timezone.utc)
        exp_date = key.expiration_date.replace(tzinfo=timezone.utc)
        if exp_date < now:
            key.is_active = False

    return key

@app.post("/api/keys", response_model=schemas.APIKeyResponse)
async def create_api_key(
    key_data: schemas.APIKeyCreate, 
    db: Session = Depends(database.get_db),
    current_user: str = Depends(get_current_user)
):
    # Check if expiration_date is in the past
    is_active = True
    if key_data.expiration_date:
        # Handle timezone-aware datetime comparison
        now = datetime.now(timezone.utc)
        exp_date = key_data.expiration_date
        if exp_date.tzinfo is None:
            exp_date = exp_date.replace(tzinfo=timezone.utc)
        if exp_date < now:
            is_active = False
    
    # Strip timezone info before saving to database
    expiration_date = key_data.expiration_date
    if expiration_date and expiration_date.tzinfo:
        expiration_date = expiration_date.replace(tzinfo=None)
    
    db_key = models.APIKey(
        name=key_data.name,
        key_value=key_data.key_value,
        expiration_date=expiration_date,
        notes=key_data.notes,
        is_active=is_active
    )
    db.add(db_key)
    db.commit()
    db.refresh(db_key)
    return db_key

@app.put("/api/keys/{key_id}", response_model=schemas.APIKeyResponse)
async def update_api_key(
    key_id: int, 
    key_data: schemas.APIKeyUpdate, 
    db: Session = Depends(database.get_db),
    current_user: str = Depends(get_current_user)
):
    db_key = db.query(models.APIKey).filter(models.APIKey.id == key_id).first()
    if db_key is None:
        raise HTTPException(status_code=404, detail="API Key not found")
    
    update_data = key_data.dict(exclude_unset=True)
    
    # Handle expiration_date timezone and update is_active
    if "expiration_date" in update_data and update_data["expiration_date"]:
        exp_date = update_data["expiration_date"]
        
        # Check if expired
        now = datetime.now(timezone.utc)
        if exp_date.tzinfo is None:
            exp_date_aware = exp_date.replace(tzinfo=timezone.utc)
        else:
            exp_date_aware = exp_date
        
        if exp_date_aware < now:
            update_data["is_active"] = False
        else:
            update_data["is_active"] = True
        
        # Strip timezone before saving to database
        if exp_date.tzinfo:
            update_data["expiration_date"] = exp_date.replace(tzinfo=None)
    
    for field, value in update_data.items():
        setattr(db_key, field, value)
    
    db.commit()
    db.refresh(db_key)
    return db_key

@app.delete("/api/keys/{key_id}")
async def delete_api_key(
    key_id: int, 
    db: Session = Depends(database.get_db),
    current_user: str = Depends(get_current_user)
):
    db_key = db.query(models.APIKey).filter(models.APIKey.id == key_id).first()
    if db_key is None:
        raise HTTPException(status_code=404, detail="API Key not found")
    
    db.delete(db_key)
    db.commit()
    return {"message": "API Key deleted successfully"}

# Health check
@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now()}

# Mount static files from frontend dist directory
# 检查dist目录是否存在
dist_path = "/root/project/api_key_mgr/frontend/dist"
if os.path.exists(dist_path):
    app.mount("/assets", StaticFiles(directory=f"{dist_path}/assets"), name="assets")
    
    @app.get("/")
    async def serve_index():
        return FileResponse(f"{dist_path}/index.html")
    
    @app.get("/{path:path}")
    async def serve_spa(path: str):
        # 如果是API请求，返回404
        if path.startswith("api/"):
            raise HTTPException(status_code=404, detail="Not found")
        # 否则返回index.html（SPA路由）
        return FileResponse(f"{dist_path}/index.html")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5005)
