from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import date
from typing import List
import models, schemas
from database import get_db

router = APIRouter()


# --- Save daily entry ---

@router.post("/daily-entry", response_model=dict)
def save_daily_entry(entry: schemas.DailyEntryCreate, db: Session = Depends(get_db)):
    print("came here",entry)

    # delete any existing entry for this date first
    # so your father can re-submit and correct mistakes
    db.query(models.DailyJuiceSale).filter(
        models.DailyJuiceSale.date == entry.date
    ).delete()

    db.query(models.DailyExpense).filter(
        models.DailyExpense.date == entry.date
    ).delete()

    # save each juice sale as a separate row
    for juice in entry.juice_sales:
        sale = models.DailyJuiceSale(
            date=entry.date,
            juice_name=juice.juice_name,
            quantity_sold=juice.quantity_sold,
            price_per_unit=juice.price_per_unit,
            subtotal=juice.subtotal,
        )
        db.add(sale)

    # save each expense as a separate row
    for expense in entry.expenses:
        exp = models.DailyExpense(
            date=entry.date,
            label=expense.label,
            amount=expense.amount,
        )
        db.add(exp)

    # commit saves everything to PostgreSQL in one go
    db.commit()

    return { "message": "Entry saved successfully" }


# --- Get daily summary for analysis page ---

@router.get("/analysis/monthly", response_model=List[schemas.DailySummary])
def get_monthly_summary(month: int, year: int, db: Session = Depends(get_db)):

    # get all juice sales for this month and year
    sales = db.query(models.DailyJuiceSale).filter(
        models.DailyJuiceSale.date >= date(year, month, 1),
        models.DailyJuiceSale.date <= date(year, month, 28)
    ).all()

    # get all expenses for this month and year
    expenses = db.query(models.DailyExpense).filter(
        models.DailyExpense.date >= date(year, month, 1),
        models.DailyExpense.date <= date(year, month, 28)
    ).all()

    # group sales by date
    sales_by_date = {}
    for sale in sales:
        d = str(sale.date)
        if d not in sales_by_date:
            sales_by_date[d] = 0
        sales_by_date[d] += sale.subtotal

    # group expenses by date
    expenses_by_date = {}
    for exp in expenses:
        d = str(exp.date)
        if d not in expenses_by_date:
            expenses_by_date[d] = 0
        expenses_by_date[d] += exp.amount

    # combine into daily summaries
    all_dates = set(list(sales_by_date.keys()) + list(expenses_by_date.keys()))

    summaries = []
    for d in sorted(all_dates):
        revenue = sales_by_date.get(d, 0)
        expense = expenses_by_date.get(d, 0)
        summaries.append(schemas.DailySummary(
            date=d,
            total_revenue=revenue,
            total_expenses=expense,
            profit=revenue - expense,
        ))

    return summaries


# --- Get today's entry if it exists ---

@router.get("/daily-entry/today", response_model=dict)
def get_today_entry(db: Session = Depends(get_db)):

    today = date.today()

    sales = db.query(models.DailyJuiceSale).filter(
        models.DailyJuiceSale.date == today
    ).all()

    expenses = db.query(models.DailyExpense).filter(
        models.DailyExpense.date == today
    ).all()

    return {
        "juice_sales": [
            {
                "juice_name": s.juice_name,
                "quantity_sold": s.quantity_sold,
                "price_per_unit": s.price_per_unit,
                "subtotal": s.subtotal,
            }
            for s in sales
        ],
        "expenses": [
            {
                "label": e.label,
                "amount": e.amount,
            }
            for e in expenses
        ]
    }

@router.get("/summary/today", response_model=dict)
def get_today_summary(db: Session = Depends(get_db)):
    today = date.today()

    # get all juice sales for today
    sales = db.query(models.DailyJuiceSale).filter(
        models.DailyJuiceSale.date == today
    ).all()

    # get all expenses for today
    expenses = db.query(models.DailyExpense).filter(
        models.DailyExpense.date == today
    ).all()

    total_revenue = sum(s.subtotal for s in sales)
    total_expenses = sum(e.amount for e in expenses)

    return {
        "total_revenue": total_revenue,
        "total_expenses": total_expenses,
        "profit": total_revenue - total_expenses,
    }