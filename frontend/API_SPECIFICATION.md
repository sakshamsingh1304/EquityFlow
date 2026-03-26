# API Specification

## Authentication
- POST /auth/login: Login with email and password
- GET /auth/me: Get current user profile (Authenticated)

## Equity
- GET /equity/grants: List all option grants (Authenticated)
- GET /equity/grants/:id: Get specific grant details (Authenticated)
- GET /equity/exercises: List all exercise records (Authenticated)
- POST /equity/grants/:grantId/exercise: Exercise a grant (Authenticated)
  - Body: { quantity: number }
