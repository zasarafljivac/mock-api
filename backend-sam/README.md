# Todo Backend – AWS SAM

Simple AWS SAM application that exposes a REST API for todos using:

- API Gateway (REST)
- Lambda
- DynamoDB (on-demand billing)

## Prerequisites

- AWS CLI configured
- AWS SAM CLI installed
- Node.js 18+ (for SAM CLI and local tooling)

## Install dependencies

```bash
cd backend-sam/src
npm install
```

## Run locally

In the `backend-sam` folder:

```bash
sam build
sam local start-api
```

By default the local endpoint will be `http://127.0.0.1:3000`.

Use this in your frontend `.env.local`:

```bash
VITE_API_BASE_URL=http://127.0.0.1:3000
```

## Deploy to AWS (example)

```bash
sam build
sam deploy --guided
```

After deployment, SAM will print the `ApiUrl` output. Use that as
`VITE_API_BASE_URL` when you want the React app to talk to the
deployed API.
