from fastapi import APIRouter
from app.api.v1.endpoints import health, auth, children, check_ins, analytics, knowledge, context, coach, live_parenting, parent_practice, feedback, admin, queries

api_v1_router = APIRouter()

# Include endpoint sub-routers
api_v1_router.include_router(health.router, tags=["Health"])
api_v1_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_v1_router.include_router(children.router, prefix="/children", tags=["Children"])
api_v1_router.include_router(
    check_ins.router,
    prefix="/children/{child_id}/check-ins",
    tags=["Daily Check-Ins & Behavior Events"]
)
api_v1_router.include_router(
    analytics.router,
    prefix="/children/{child_id}/analytics",
    tags=["Deterministic Behavior Analytics"]
)
api_v1_router.include_router(
    knowledge.router,
    prefix="/knowledge",
    tags=["Parenting Knowledge Base"]
)
api_v1_router.include_router(
    context.router,
    prefix="/children/{child_id}/context",
    tags=["Context Assembly Layer"]
)
api_v1_router.include_router(
    coach.router,
    tags=["Grounded Parenting Coach"]
)
api_v1_router.include_router(
    live_parenting.router,
    prefix="/live-parenting",
    tags=["Live Parenting Guidance"]
)
api_v1_router.include_router(
    parent_practice.router,
    prefix="/practice",
    tags=["Parent Practice Simulation"]
)
api_v1_router.include_router(
    feedback.router,
    prefix="/feedback",
    tags=["Parent Guidance Feedback"]
)

api_v1_router.include_router(
    admin.router,
    prefix="/admin",
    tags=["Admin Dashboard API"]
)

api_v1_router.include_router(
    queries.router,
    prefix="/queries",
    tags=["User Queries"]
)



