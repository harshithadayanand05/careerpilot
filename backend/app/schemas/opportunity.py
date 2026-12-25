from datetime import date
from typing import Optional

from pydantic import BaseModel


class OpportunityCreate(BaseModel):
    organization_name: str
    post_name: Optional[str] = None
    educational_qualification: Optional[str] = None
    min_cgpa: Optional[float] = None
    selection_process: Optional[str] = None
    employment_type: Optional[str] = None
    application_open_date: Optional[date] = None
    application_close_date: Optional[date] = None
    official_notification_link: Optional[str] = None
    official_application_link: Optional[str] = None


class OpportunityOut(BaseModel):
    id: int
    opportunity_type: str
    organization_name: str
    post_name: Optional[str] = None
    educational_qualification: Optional[str] = None
    min_cgpa: Optional[float] = None
    selection_process: Optional[str] = None
    employment_type: Optional[str] = None
    application_open_date: Optional[date] = None
    application_close_date: Optional[date] = None
    official_notification_link: Optional[str] = None
    official_application_link: Optional[str] = None

    class Config:
        from_attributes = True