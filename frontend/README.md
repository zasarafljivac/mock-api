# Todo App – Step 1 (Mock API + Swagger)

This is a simple React + Vite frontend that talks to a local mock API.
The API is defined with an OpenAPI (Swagger) document and implemented
via a small Express mock server.

## Running the frontend

```bash
cd frontend
npm install
npm run dev
```

The app defaults to `VITE_API_BASE_URL=http://localhost:3001`.  
You can override it by creating a `.env.local` file:

```bash
VITE_API_BASE_URL=http://localhost:3001
```
