# Todo App – Step 2 (Real AWS SAM API)

This is the same React + Vite frontend, but now it is intended to talk to
a real AWS SAM-powered backend instead of the mock API.

## Running the frontend (locally against SAM)

First, start the SAM API locally (see `../backend-sam/README.md`).

Then:

```bash
cd frontend
npm install
npm run dev
```

Set the API base URL via environment variable (for local SAM it is typically `http://127.0.0.1:3000`):

Create `.env.local`:

```bash
VITE_API_BASE_URL=http://127.0.0.1:3000
```
