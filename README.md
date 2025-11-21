# Step 2 – React + Vite frontend with real AWS SAM backend

Folders:

- `frontend` – React + Vite SPA (same UI as step 1)
- `backend-sam` – AWS SAM template + Lambda + DynamoDB

## Quick start (local)

1. **Start the SAM API locally**

   ```bash
   cd backend-sam
   sam build
   sam local start-api
   ```

   This listens on `http://127.0.0.1:3000` by default.

2. **Start the frontend**

   ```bash
   cd frontend
   npm install
   echo "VITE_API_BASE_URL=http://127.0.0.1:3000" > .env.local
   npm run dev
   ```

3. Open the app in your browser at the URL printed by Vite.
