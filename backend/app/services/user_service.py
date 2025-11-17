from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.user import User, RoleEnum
from app.schemas.user import UserCreate, UserUpdate
from app.repositories.user_repository import UserRepository
from app.services.auth_service import hash_password, verify_password, create_access_token

class UserService:
    def __init__(self, db: Session):
        self.repo = UserRepository(db)
        self.db = db

    def register(self, data: UserCreate) -> User:
        if self.repo.get_by_username(data.username):
            raise HTTPException(status_code=400, detail="Username already exists")
        if self.repo.get_by_email(data.email):
            raise HTTPException(status_code=400, detail="Email already exists")
        user = User(
            username=data.username,
            email=data.email,
            password=hash_password(data.password),
            role=data.role,
        )
        return self.repo.create(user)

    def authenticate(self, username: str, password: str) -> str:
        user = self.repo.get_by_username(username)
        if not user or not verify_password(password, user.password):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        return create_access_token(subject=user.username)

    def get_user_by_username(self, username: str) -> Optional[User]:
        return self.repo.get_by_username(username)

    def list_users(self, current_user: User) -> List[User]:
        if current_user.role == RoleEnum.admin:
            return list(self.repo.list_all())
        return [current_user]

    def update_user(self, target_user: User, data: UserUpdate, current_user: User) -> User:
        if current_user.role != RoleEnum.admin and current_user.id != target_user.id:
            raise HTTPException(status_code=403, detail="Not authorized")
        if data.username and data.username != target_user.username:
            if self.repo.get_by_username(data.username):
                raise HTTPException(status_code=400, detail="Username already exists")
            target_user.username = data.username
        if data.email and data.email != target_user.email:
            if self.repo.get_by_email(data.email):
                raise HTTPException(status_code=400, detail="Email already exists")
            target_user.email = data.email
        if data.role and current_user.role == RoleEnum.admin:
            target_user.role = data.role
        if data.password:
            target_user.password = hash_password(data.password)
        return self.repo.save(target_user)

    def delete_user(self, target_user: User, current_user: User) -> None:
        if current_user.role != RoleEnum.admin:
            raise HTTPException(status_code=403, detail="Not authorized")
        self.repo.delete(target_user)
