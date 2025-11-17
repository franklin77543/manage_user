from typing import Optional, Sequence
from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.user import User

class UserRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, user_id: int) -> Optional[User]:
        return self.db.get(User, user_id)

    def get_by_username(self, username: str) -> Optional[User]:
        stmt = select(User).where(User.username == username)
        return self.db.execute(stmt).scalar_one_or_none()

    def get_by_email(self, email: str) -> Optional[User]:
        stmt = select(User).where(User.email == email)
        return self.db.execute(stmt).scalar_one_or_none()

    def list_all(self) -> Sequence[User]:
        stmt = select(User).order_by(User.id.desc())
        return list(self.db.execute(stmt).scalars())

    def list_by_ids(self, ids: Sequence[int]) -> Sequence[User]:
        stmt = select(User).where(User.id.in_(ids))
        return list(self.db.execute(stmt).scalars())

    def create(self, user: User) -> User:
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def delete(self, user: User) -> None:
        self.db.delete(user)
        self.db.commit()

    def save(self, user: User) -> User:
        self.db.commit()
        self.db.refresh(user)
        return user
