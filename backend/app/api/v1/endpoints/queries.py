from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.api import deps
from app.models.query import UserQuery
from app.schemas.query_schemas import UserQueryCreate, UserQueryResponse

router = APIRouter()


@router.post("", response_model=UserQueryResponse, status_code=status.HTTP_201_CREATED)
def submit_user_query(
    payload: UserQueryCreate,
    db: Session = Depends(deps.get_db),
):
    """
    Submit a user query/message from the About page.
    """
    entry = UserQuery(
        name=payload.name.strip(),
        email=payload.email.strip(),
        message=payload.message.strip(),
    )
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return entry
