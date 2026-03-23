from sqlalchemy import Column, Integer, String, Float, Date
from database import Base

# this table stores one row for each juice sold each day
class DailyJuiceSale(Base):
    __tablename__ = "daily_juice_sales"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(Date, nullable=False)
    juice_name = Column(String, nullable=False)
    quantity_sold = Column(Integer, nullable=False, default=0)
    price_per_unit = Column(Float, nullable=False)
    subtotal = Column(Float, nullable=False)


# this table stores one row for each expense each day
class DailyExpense(Base):
    __tablename__ = "daily_expenses"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(Date, nullable=False)
    label = Column(String, nullable=False)
    amount = Column(Float, nullable=False)