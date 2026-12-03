# Task Priority Filter API

Base URL: `http://localhost:20000/api/v1/task`

The API supports `High`, `Medium`, and `Low` priorities (case-insensitive). If `priority` is omitted, all tasks in the caller's permitted scope are returned.

## Admin – fetch all tasks

`GET /api/v1/task/admin/tasks?priority=High`

Required header: `x-user-id: <MongoDB admin user _id>`

An active user whose database `role` is `admin` can retrieve tasks assigned to every user. The `priority` query parameter is optional.

## User – fetch own tasks

`GET /api/v1/task/user/tasks?priority=Medium`

Required header: `x-user-id: <MongoDB user _id>`

An active user whose database `role` is `user` can retrieve only tasks where `assignedTo` matches that user's ID. The `priority` query parameter is optional.

## Examples

```bash
# Admin: all high-priority tasks
curl -H "x-user-id: ADMIN_MONGODB_ID" \
  "http://localhost:20000/api/v1/task/admin/tasks?priority=High"

# Admin: all tasks, without a priority filter
curl -H "x-user-id: ADMIN_MONGODB_ID" \
  "http://localhost:20000/api/v1/task/admin/tasks"

# User: only their low-priority tasks
curl -H "x-user-id: USER_MONGODB_ID" \
  "http://localhost:20000/api/v1/task/user/tasks?priority=Low"
```

## Response

Successful responses use HTTP `200` and return `success`, `count`, `filter`, and `data`. Invalid priority values return `400`. Missing identity headers return `401`; missing, inactive, or wrong-role identities are rejected with `401`/`403` as appropriate.

## Priority values when creating tasks

The existing `POST /api/v1/task/createTask` endpoint accepts `priority` as `High`, `Medium`, or `Low` (lowercase is also accepted). Values are stored in lowercase to match the existing Mongoose enum.

## Important authentication note

This project did not contain a login, session, or JWT authentication implementation. For this task, `x-user-id` is checked against the MongoDB User collection and its stored role/status to demonstrate role-based endpoint access. A client can spoof this header, so this mechanism is suitable only for local development/demo use. Before production deployment, replace it with verified authentication (for example, JWT middleware) and derive the user ID from the verified token, never directly from a client-supplied header.
