# 🧃 SV Juice Center — Business Management App

A full-stack business management application built for a real, family-owned juice shop to replace manual daily bookkeeping. The shop owner previously tracked expenses and inventory in a handwritten book every day — this app digitises the entire process into a simple interface he can use every night in under 2 minutes.

> Built for and actively used by a live business.

---

## 💡 The problem it solves

Running a small juice shop means tracking daily sales, ingredient costs, and stock levels — all previously done by hand in a notebook. This app replaces that with a clean digital tool:

- At the end of each day the owner enters how many of each juice was sold
- He logs any expenses (ingredients, supplies, utilities)
- The app instantly calculates revenue, expenses, and profit for the day
- The Analysis page shows monthly charts and trends over time

---

## 🛠️ Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React, Material UI, Recharts |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| API testing | FastAPI Swagger UI |

---

## 📸 Screenshots

> _Add screenshots here_

---

## 🗂️ Project structure

```
NEw_Juice_Shop/
  client/                  ← React frontend
    src/
      screens/
        HomePage.jsx       ← live today's stats
        DailyEntry.jsx     ← enter juices sold + expenses
        Analysis.jsx       ← monthly charts and trends
      components/
        Header.jsx         ← navigation bar
      api.js               ← all API calls in one place
  server/                  ← FastAPI backend
    main.py                ← app entry point + CORS
    database.py            ← PostgreSQL connection
    models.py              ← database tables
    schemas.py             ← data validation
    routes.py              ← API endpoints
    .env                   ← database credentials (not committed)
```

---

## 🚀 Getting started

### Prerequisites
- Node.js 18+
- Python 3.9+
- PostgreSQL 14+

### Frontend setup

```bash
cd client
npm install
npm start
```

Runs on `http://localhost:3000`

### Backend setup

```bash
cd server

# create and activate virtual environment
python -m venv venv
venv\Scripts\activate       # Windows
source venv/bin/activate    # Mac/Linux

# install dependencies
pip install fastapi uvicorn psycopg2-binary sqlalchemy python-dotenv
```

Create a `.env` file inside `server/`:

```env
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/juiceshop
```

Create the database in pgAdmin — name it `juiceshop`, then run:

```bash
python -m uvicorn main:app --reload --port 8000
```

Runs on `http://localhost:8000`

API documentation available at `http://localhost:8000/docs`

---

## 🔌 API endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/daily-entry` | Save today's juice sales and expenses |
| GET | `/api/daily-entry/today` | Get today's entry to pre-fill the form |
| GET | `/api/analysis/monthly` | Get daily summaries for a given month |
| GET | `/api/summary/today` | Get today's revenue, expenses and profit |

---

## 📱 How it works day to day

**During the day** — the shop owner uses a simple paper tally sheet to mark each juice sold. This takes half a second per sale with no phone needed during busy hours.

**At night** — he opens the app, enters the numbers from his tally sheet, adds any expenses for the day, and hits Save. The app stores everything and updates the charts automatically.

---

## 👤 Author

**Suvish Sunilkumar Jain**
[LinkedIn](https://www.linkedin.com/in/suvish-sunilkumar-jain-702766168) · [GitHub](https://github.com/Suvish23)

---
