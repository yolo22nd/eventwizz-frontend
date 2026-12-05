# EventWizz: Frontend

React frontend for **EventWizz**, an event management platform for colleges. Students discover and register for events; committees propose events and book venues; faculty review and approve them.

**Live app:** [eventwizz.netlify.app](https://eventwizz.netlify.app) · **Backend:** [eventwizz-backend](https://github.com/yolo22nd/eventwizz-backend)

## Features

- Separate dashboards for **students, committees and faculty**, driven by role-based access from the API
- **JWT authentication** with protected routes
- **Event proposals and multi-stage approvals**, including pending, approved and rejected views
- **Venue booking** with availability checks to prevent clashes
- **Event registration with Razorpay payments**

## Tech stack

React 18 · React Router 6 · Axios · Tailwind CSS · Material UI · Netlify

## Running locally

```bash
npm install
echo "REACT_APP_API_URL=http://127.0.0.1:8000" > .env   # point to your backend
npm start
```

The app runs at http://localhost:3000. Build for production with `npm run build`.
