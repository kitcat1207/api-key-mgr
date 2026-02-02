from pydantic import BaseModel
from datetime import datetime
from typing import Optional

# Base schema
class APIKeyBase(BaseModel):
    name: str
    key_value: str
    expiration_date: Optional[datetime] = None
    notes: Optional[str] = None

# Create schema
class APIKeyCreate(APIKeyBase):
    pass

# Update schema
class APIKeyUpdate(BaseModel):
    name: Optional[str] = None
    expiration_date: Optional[datetime] = None
    notes: Optional[str] = None

# Response schema
class APIKeyResponse(APIKeyBase):
    id: int
    created_at: datetime
    is_active: bool

    class Config:
        from_attributes = True

# Login schema
class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    access_token: str
    token_type: str
