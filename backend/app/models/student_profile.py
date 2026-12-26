from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey
from sqlalchemy.orm import relationship

from app.db.database import Base


class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)

    degree = Column(String, nullable=True)
    branch = Column(String, nullable=True)
    college = Column(String, nullable=True)
    graduation_year = Column(Integer, nullable=True)
    cgpa = Column(Float, nullable=True)
    has_backlog = Column(Boolean, default=False)
    technical_skills = Column(String, nullable=True)
    programming_languages = Column(String, nullable=True)
    areas_of_interest = Column(String, nullable=True)
    preferred_language = Column(String, default="english")  # "english" or "kannada"

    user = relationship("User", backref="profile")