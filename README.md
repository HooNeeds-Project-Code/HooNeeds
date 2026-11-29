# HooNeeds
A student marketplace for UVA students to buy, sell, and exchange used items.

## Run it
```bash
cd server && npm install && cp ../.env.example .env && npm run dev
cd client && npm install && npm run dev
```

## Who codes what
- **Frontend** (Mushfiq, Isaac): `client/src/pages`, `client/src/components`
- **Backend** (Enoch, Daniel): `server/routes`, `server/controllers`, `server/models`

Every file has a `TODO` comment saying what belongs in it.

## Git workflow
- Never push straight to `main`. Make a branch: `git checkout -b feature/browse-page`
- Commit small, push the branch, open a Pull Request, get one teammate to review.
- Pull before you start work: `git pull origin main`
