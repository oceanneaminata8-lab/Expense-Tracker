# Personal Finance Management Web App - Project Specification

## 1. Project Overview
A full-stack application for managing personal finances, tracking income and expenses, and monitoring savings goals.

## 2. Architecture
- **Frontend:** Angular (Modern, Component-based)
- **Backend:** Django REST Framework (Python)
- **Database:** PostgreSQL (Production) / SQLite (Development)
- **Authentication:** JWT (JSON Web Tokens)

## 3. Screen List & UI Modules
### Authentication
- **Login:** Email/Password fields with "Forgot Password" and "Register" links.
- **Register:** User profile setup (Name, Email, Password, Currency preference).

### Financial Hub
- **Dashboard:** High-level overview. Cards for Total Income, Total Expenses, and Current Balance. Visual charts for monthly trends and spending by category.
- **Income Module:** List view of income sources with "Add Income" modal/page.
- **Expenses Module:** List view of expenditures with "Add Expense" modal/page.
- **Categories Module:** Management of custom categories (e.g., Rent, Salary, Groceries).
- **Goals Module:** Savings targets with progress bars and "Add Goal" functionality.

## 4. API Endpoints (Django REST Framework)
- `POST /api/accounts/register/` - User registration
- `POST /api/accounts/login/` - JWT Token pair generation
- `GET/POST /api/income/` - List/Create income
- `GET/POST /api/expenses/` - List/Create expenses
- `GET/POST /api/categories/` - List/Create categories
- `GET/POST /api/goals/` - List/Create savings goals

## 5. Folder Structure
### Angular
- `src/app/core/`: Guards, Interceptors, Services (AuthService, ApiService)
- `src/app/shared/`: Components (Nav, Sidebar, Charts), Models, Pipes
- `src/app/modules/`: Dashboard, Income, Expenses, Categories, Goals (each with their own components/routing)

### Django
- `core/`: Settings, WSGI, ASGI
- `apps/`: accounts, income, expenses, categories, goals
- `api/`: Global URL routing
