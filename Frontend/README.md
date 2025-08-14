# Frontend Notes

- New Admin UI available at route `/admin` (visible when logged in as a user having role `ADMIN`).
- Admin features: list users, search by username, create user, edit user fields, update roles, delete user.
- App reads JWT from `localStorage.jwt` and user roles from `localStorage.roles` after login.
