from datetime import datetime
from enum import Enum

from sqlalchemy import Integer, String, DateTime, Enum as SqlEnum
from sqlalchemy.orm import Mapped, mapped_column

from app.db.database import Base

class RoleEnum(str, Enum):
    admin = "Admin"
    user = "User"

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    username: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    password: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[RoleEnum] = mapped_column(SqlEnum(RoleEnum), default=RoleEnum.user, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
