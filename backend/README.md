FinTrack Backend — Node.js / Express

A REST API for the FinTrack expense tracker Angular frontend.

 Stack
- Runtime: Node.js (v20+)
- Framework: Express.js
- ORM: Prisma (SQLite for dev, PostgreSQL for prod)
- Auth: JWT (access + refresh tokens) via jsonwebtoken + bcryptjs

 Quick Start

bash
npm install
npx prisma migrate dev --name init
node src/seed.js
node src/index.js
```

Server runs at http://localhost:8000

Demo credentials: 'demo@fintrack.pro' / 'Demo@1234'


 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | ❌ | Register, returns JWT pair |
| POST | /api/auth/login | ❌ | Login, returns JWT pair + user |
| POST | /api/auth/refresh | ❌ | Refresh access token |
| GET | /api/auth/profile | ✅ | Get current user |
| PUT | /api/auth/profile | ✅ | Update name / currency |
| GET/POST | /api/categories | ✅ | List / create categories |
| GET/PUT/DELETE | /api/categories/:id | ✅ | Get / update / delete |
| GET/POST | /api/income | ✅ | List / create income |
| GET/PUT/DELETE | /api/income/:id | ✅ | Get / update / delete |
| GET/POST | /api/expenses | ✅ | List / create expenses |
| GET/PUT/DELETE | /api/expenses/:id | ✅ | Get / update / delete |
| GET/POST | /api/goals | ✅ | List / create goals |
| GET/PUT/DELETE | /api/goals/:id | ✅ | Get / update / delete |
| GET | /api/dashboard | ✅ | Full dashboard stats |

 .env

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-strong-secret"
JWT_ACCESS_EXPIRES="60m"
JWT_REFRESH_EXPIRES="7d"
PORT=8000
```
