# Todo API Docs (Swagger UI)

This is a small Express server that exposes Swagger UI for the
AWS SAM Todo API.

It reads `../openapi.yaml` and serves docs at `/docs`.


## How you use it in practice

1. **Run SAM API locally**

```bash
cd backend-sam
sam build
sam local start-api
# -> http://127.0.0.1:3000
```

2. **Run Swagger UI docs server**
```bash
cd backend-sam/docs-server
npm install
npm start
# -> http://localhost:3001/docs
```

3. **Access Swagger UI**
 React frontend still points to the SAM API:
```bash
# frontend/.env.local
VITE_API_BASE_URL=http://127.0.0.1:3000
```