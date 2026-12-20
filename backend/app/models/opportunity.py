from datetime import datetime, timezone

from sqlalchemy import Column, Integer, String, Float, Text, Date, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.db.database import Base


class Opportunity(Base):
    __tablename__ = "opportunities"

    id = Column(Integer, primary_key=True, index=True)

    # "placement" or "government"
    opportunity_type = Column(String, nullable=False, index=True)

    # Links to companies table only when opportunity_type == "placement"
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=True)

    organization_name = Column(String, nullable=False)
    post_name = Column(String, nullable=True)
    educational_qualification = Column(Text, nullable=True)
    min_age = Column(Integer, nullable=True)
    max_age = Column(Integer, nullable=True)
    min_cgpa = Column(Float, nullable=True)
    backlog_allowed = Column(String, nullable=True)  # "yes" / "no" / "not specified"
    selection_process = Column(Text, nullable=True)
    syllabus = Column(Text, nullable=True)

    employment_type = Column(String, nullable=True)  # permanent / contractual / temporary

    application_open_date = Column(Date, nullable=True)
    application_close_date = Column(Date, nullable=True)

    official_notification_link = Column(String, nullable=True)
    official_application_link = Column(String, nullable=True)

    is_verified = Column(String, default="unverified")  # "verified" / "unverified"

    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    company = relationship("Company", backref="opportunities")