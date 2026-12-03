# Task Priority Filtering – Implementation Notes

## Stack
- Node.js
- Express.js
- MongoDB with Mongoose

## Run the project
1. Install Node.js and start MongoDB locally.
2. Open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm start` (or `npm run dev`).
5. The API listens on port `20000` and MongoDB database `sri-eshwar-final-project`.

## New APIs
| Role | Method | Endpoint | Optional filter |
|---|---|---|---|
| Admin | GET | `/api/v1/task/admin/tasks` | `?priority=High` |
| User | GET | `/api/v1/task/user/tasks` | `?priority=Medium` |

Both endpoints require the `x-user-id` header. The server checks that ID against the User collection, verifies the account is active, and checks the role. Admins can see all tasks. Users can see only tasks assigned to themselves.

Allowed priority values: `High`, `Medium`, `Low` (case-insensitive). Omit the query parameter to fetch all tasks in the permitted scope.

See `docs/TASK_PRIORITY_API.md` for cURL examples, response details, and the authentication limitation.
