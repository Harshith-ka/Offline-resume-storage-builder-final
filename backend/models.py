from sqlalchemy import Column, Integer, String, JSON, DateTime, Boolean
from sqlalchemy.sql import func
from database import Base
import datetime

class ResumeModel(Base):
    __tablename__ = "resumes"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, index=True, nullable=True)
    title = Column(String, default="My Resume")
    personal_info = Column(JSON, default={})
    sections = Column(JSON, default=[])
    template_id = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class TemplateModel(Base):
    __tablename__ = "templates"

    id = Column(String, primary_key=True, index=True)
    name = Column(String)
    category = Column(String)
    description = Column(String)
    preview_url = Column(String)
    featured = Column(Boolean, default=False)
    structure = Column(JSON, default={})
