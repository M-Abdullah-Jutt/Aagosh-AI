from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class UserQueryCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(..., min_length=2, max_length=3000)


class UserQueryResponse(BaseModel):
    id: str
    name: str
    email: str
    message: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
