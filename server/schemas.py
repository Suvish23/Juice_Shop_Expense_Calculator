from pydantic import BaseModel
from datetime import date
from typing import List


# --- Juice Sale Schemas ---

# this is the shape of one juice entry coming FROM the frontend
class JuiceSaleCreate(BaseModel):
    juice_name: str
    quantity_sold: int
    price_per_unit: float
    subtotal: float


# this is the shape of one juice entry going BACK to the frontend
# includes id and date which the backend adds automatically
class JuiceSaleResponse(JuiceSaleCreate):
    id: int
    date: date

    class Config:
        from_attributes = True


# --- Expense Schemas ---

# shape of one expense coming FROM the frontend
class ExpenseCreate(BaseModel):
    label: str
    amount: float


# shape of one expense going BACK to the frontend
class ExpenseResponse(ExpenseCreate):
    id: int
    date: date

    class Config:
        from_attributes = True


# --- Daily Entry Schema ---

# this is the full daily entry the frontend sends in one go
# contains a list of juice sales and a list of expenses
class DailyEntryCreate(BaseModel):
    date: date
    juice_sales: List[JuiceSaleCreate]
    expenses: List[ExpenseCreate]


# --- Analysis Schemas ---

# shape of data returned for the analysis page
class DailySummary(BaseModel):
    date: date
    total_revenue: float
    total_expenses: float
    profit: float

    class Config:
        from_attributes = True