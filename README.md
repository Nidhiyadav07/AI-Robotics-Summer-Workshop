# AI & Robotics Summer Workshop — Landing Page

A responsive workshop landing page for **kidrove.com**, built as a two-part project:

- **`frontend/`** — React 18 + TypeScript + Tailwind CSS (Vite)
- **`backend/`** — Express.js API with a `POST /api/enquiry` endpoint (MongoDB optional, with an in-memory fallback)

## Workshop being advertised

| Field | Value |
|---|---|
| Age Group | 8–14 Years |
| Duration | 4 Weeks |
| Mode | Online |
| Fee | ₹2,999 |
| Start Date | 15 July 2026 |

## Project structure

```
kidrove-workshop/
├── frontend/                 # React + TypeScript + Tailwind (Vite)
│   ├── src/
│   │   ├── components/       # Header, Hero, WorkshopSpecs, LearningOutcomes, FAQSection, RegistrationForm, Footer
│   │   ├── hooks/             useEnquiryForm.ts   (form state, validation, submit logic)
│   │   ├── api/                enquiry.ts          (axios call to the backend)
│   │   ├── data/                workshop.ts         (workshop copy: specs, outcomes, FAQs)
│   │   └── types.ts
│   └── ...config files
└── backend/                  # Express API
    ├── server.js
    ├── routes/enquiry.js
    ├── controllers/enquiryController.js
    ├── middleware/validateEnquiry.js
    ├── models/Enquiry.js      (Mongoose schema — only used if MONGO_URI is set)
    └── config/db.js
```

## Why it's structured this way

The frontend keeps **content separate from presentation** (`data/workshop.ts`) so the copy can be edited without touching JSX, and keeps **form logic separate from markup** (`hooks/useEnquiryForm.ts`) so `RegistrationForm.tsx` only renders — it doesn't manage state. The backend keeps **validation, data access, and routing in separate files** so each piece can be tested or swapped independently (e.g. swapping the in-memory store for MongoDB only touches `enquiryController.js`).

## Getting started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # optional: add a MONGO_URI here if you want persistence
npm run dev             # starts on http://localhost:5000
```

If `MONGO_URI` is left blank, the API still works fully — submissions are kept in memory for the life of the server process. This means graders can test the endpoint with zero database setup.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # defaults to http://localhost:5000, change if needed
npm run dev             # starts on http://localhost:5173
```

Open `http://localhost:5173` in a browser. The "Enroll Now" buttons scroll to the registration form, which posts to the backend.

## API reference

### `POST /api/enquiry`

**Request body**

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "phone": "+91 98765 43210"
}
```

**Validation rules**

| Field | Rule |
|---|---|
| `name` | required, at least 2 characters |
| `email` | required, must match a basic email pattern |
| `phone` | required, 7–15 digits (formatting characters like `+`, spaces, dashes are stripped before counting) |

**Success response — `201 Created`**

```json
{
  "success": true,
  "message": "Thanks! We've received your enquiry and will reach out shortly.",
  "data": {
    "id": "...",
    "name": "Aarav Sharma",
    "email": "aarav@example.com",
    "phone": "+91 98765 43210",
    "workshop": "AI & Robotics Summer Workshop"
  }
}
```

**Validation error — `400 Bad Request`**

```json
{
  "success": false,
  "message": "Please fix the errors below and try again.",
  "errors": {
    "email": "Enter a valid email address."
  }
}
```

**Quick test with curl**

```bash
curl -X POST http://localhost:5000/api/enquiry \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav@example.com","phone":"9876543210"}'
```

There's also a `GET /api/health` endpoint for a quick liveness check.

## Deployment

**Frontend (Vercel/Netlify):** set the build command to `npm run build`, the output directory to `dist`, and add an environment variable `VITE_API_BASE_URL` pointing at your deployed backend URL.

**Backend (Render/Railway/Fly.io):** set the start command to `npm start`, and configure `PORT`, `MONGO_URI` (optional), and `CORS_ORIGIN` (set this to your deployed frontend URL) as environment variables.

## Bonus features included

- TypeScript across the entire frontend
- Tailwind CSS with a custom design-token theme (`tailwind.config.js`)
- Client-side validation (inline, on blur) **and** server-side validation (defense in depth)
- Loading state on submit (disabled button + spinner) and distinct success/error states
- Accessible markup: labelled inputs, `aria-invalid`/`aria-describedby` on form errors, `aria-expanded` on the FAQ accordion, visible focus rings, `prefers-reduced-motion` support
- MongoDB integration that's optional but wired in (`models/Enquiry.js`, `config/db.js`), with an in-memory fallback so the API runs with zero setup
