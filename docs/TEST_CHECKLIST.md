# Manual API Test Checklist

Use an active admin MongoDB `_id` in `x-user-id` for admin tests and an active normal user's `_id` for user tests. Create sample tasks assigned to at least two users with each of the three priorities.

| Test | Request | Expected result |
|---|---|---|
| Admin – High | `GET /api/v1/task/admin/tasks?priority=High` | 200; all high-priority tasks across users |
| Admin – Medium | `GET /api/v1/task/admin/tasks?priority=Medium` | 200; all medium-priority tasks across users |
| Admin – Low | `GET /api/v1/task/admin/tasks?priority=Low` | 200; all low-priority tasks across users |
| Admin – no filter | `GET /api/v1/task/admin/tasks` | 200; all tasks |
| User – High | `GET /api/v1/task/user/tasks?priority=High` | 200; only caller's high-priority tasks |
| User – Medium | `GET /api/v1/task/user/tasks?priority=Medium` | 200; only caller's medium-priority tasks |
| User – Low | `GET /api/v1/task/user/tasks?priority=Low` | 200; only caller's low-priority tasks |
| Invalid priority | `?priority=Urgent` | 400 with allowed values |
| Missing identity | Omit `x-user-id` | 401 |
| Wrong role | User ID on admin endpoint or admin ID on user endpoint | 403 |
| Inactive account | Inactive account ID | 403 |

Syntax validation performed with `node --check` for the changed JavaScript files. Full database-backed request tests require a running MongoDB instance and valid test users/tasks.
