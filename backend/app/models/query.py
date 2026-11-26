import uuid
from datetime import datetime
from sqlalchemy import String, DateTime, UnicodeText
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.sql import func
from app.db.base import Base


class UserQuery(Base):
    """
    Stores contact/support queries submitted from the About page
    so they can be reviewed in the Product Admin dashboard.
    """
    __tablename__ = "user_queries"

    id: Mapped[str] = mapped_column(
        String(36),
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )
    name: Mapped[str] = mapped_column(
        String(120),
        nullable=False
    )
    email: Mapped[str] = mapped_column(
        String(255),
        index=True,
        nullable=False
    )
    message: Mapped[str] = mapped_column(
        UnicodeText,
        nullable=False
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )
