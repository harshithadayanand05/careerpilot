from typing import Optional

from pydantic import BaseModel


class CompanyOut(BaseModel):
    id: int
    name: str
    logo_url: Optional[str] = None
    eligibility_requirements: Optional[str] = None
    recruitment_process: Optional[str] = None

    class Config:
        from_attributes = True