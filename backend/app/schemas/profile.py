from typing import Optional

from pydantic import BaseModel


class ProfileUpdate(BaseModel):
    degree: Optional[str] = None
    branch: Optional[str] = None
    college: Optional[str] = None
    graduation_year: Optional[int] = None
    cgpa: Optional[float] = None
    has_backlog: Optional[bool] = None
    technical_skills: Optional[str] = None
    programming_languages: Optional[str] = None
    areas_of_interest: Optional[str] = None
    preferred_language: Optional[str] = None


class ProfileOut(BaseModel):
    degree: Optional[str] = None
    branch: Optional[str] = None
    college: Optional[str] = None
    graduation_year: Optional[int] = None
    cgpa: Optional[float] = None
    has_backlog: bool = False
    technical_skills: Optional[str] = None
    programming_languages: Optional[str] = None
    areas_of_interest: Optional[str] = None
    preferred_language: str = "english"

    class Config:
        from_attributes = True