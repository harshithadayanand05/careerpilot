from typing import Optional

from pydantic import BaseModel

from app.schemas.opportunity import OpportunityOut


class ApplicationCreate(BaseModel):
    opportunity_id: int
    status: str = "Interested"
    notes: Optional[str] = None


class ApplicationUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None


class ApplicationOut(BaseModel):
    id: int
    status: str
    notes: Optional[str] = None
    opportunity: OpportunityOut

    class Config:
        from_attributes = True