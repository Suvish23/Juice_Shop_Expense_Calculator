from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routes import router

# create all database tables automatically
# if they already exist it skips them — safe to run every time
Base.metadata.create_all(bind=engine)

# create the FastAPI app
app = FastAPI(
    title="SV Juice Shop API",
    description="Backend for SV Juice Center expense and sales tracker",
    version="1.0.0"
)

# CORS — allows the React frontend to talk to this backend
# without this the browser blocks all requests from React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# attach all our routes to the app
# prefix means every route starts with /api
# so /daily-entry becomes /api/daily-entry
app.include_router(router, prefix="/api")


# health check — just to confirm the server is running
@app.get("/")
def root():
    return { "message": "SV Juice Shop API is running" }