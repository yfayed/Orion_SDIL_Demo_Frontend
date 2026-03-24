# Frontend — Hello World Next.js

A minimal Next.js 15 (App Router) application that displays a greeting fetched from the FastAPI backend.

## Requirements

- Node.js 20+
- npm

## Setup

```bash
npm install
```

## Environment variables

Copy `.env.local` (already provided) or set manually:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Run

```bash
npm run dev
```

The app will be available at <http://localhost:3000>.

## Build for production

```bash
npm run build
npm start
```
