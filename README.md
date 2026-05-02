# B2B Healthcare SaaS Platform

A production-style React + TypeScript frontend for a B2B healthcare SaaS workflow. The app uses Firebase Authentication for email/password access, Zustand for typed client state, React Router protected routes, Tailwind CSS for the interface, and mock patient data behind an async API layer to simulate backend behavior.

## Features

- Firebase email/password signup and login
- Protected SaaS shell with sidebar and header
- Dashboard summary cards for patient operations
- Patient management with grid and list views
- Typed patient CRUD through a simulated API layer
- Zustand stores with strict TypeScript types
- Lazy-loaded dashboard, patients, and analytics pages
- Recharts analytics for patient status and gender distribution
- Manual service worker registration
- Browser notification when a new patient is added
- Feature-based scalable folder structure

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- React Router DOM v6
- Zustand
- Firebase Authentication
- Recharts
- ESLint

## Project Structure

```txt
src/
  app/
    App.tsx
    providers/
      AppProviders.tsx
      AuthProvider.tsx
    store/
      auth.store.ts
  modules/
    auth/
      types.ts
      components/
        LoginForm.tsx
        SignUpForm.tsx
      pages/
        LoginPage.tsx
        SignUpPage.tsx
    dashboard/
      pages/
        DashboardPage.tsx
    analytics/
      pages/
        AnalyticsPage.tsx
    patients/
      types.ts
      data/
        patients.mock.ts
      components/
        PatientCard.tsx
        PatientForm.tsx
        PatientGrid.tsx
        PatientTable.tsx
        ViewModeToggle.tsx
      pages/
        PatientsPage.tsx
      store/
        patient.store.ts
  components/
    common/
      EmptyState.tsx
      LoadingState.tsx
      PageHeader.tsx
    ui/
      Badge.tsx
      Button.tsx
      Input.tsx
      Select.tsx
      StatCard.tsx
  hooks/
    usePatients.ts
  layouts/
    AppLayout.tsx
    Header.tsx
    Sidebar.tsx
  routes/
    AppRoutes.tsx
    ProtectedRoute.tsx
    PublicRoute.tsx
  services/
    api/
      patient.api.ts
    firebase/
      auth.service.ts
      firebase.config.ts
    notification.service.ts
  utils/
    patientAnalytics.ts
```

## Routes

| Route | Access | Description |
| --- | --- | --- |
| `/login` | Public | Sign in with Firebase email/password auth |
| `/signup` | Public | Create a Firebase email/password account |
| `/dashboard` | Protected | Patient summary and recent visits |
| `/patients` | Protected | Patient CRUD, grid/list toggle, notifications |
| `/analytics` | Protected | Lazy-loaded charts from patient data |

## Patient Model

```ts
export interface Patient {
  id: string
  name: string
  age: number
  gender: 'male' | 'female' | 'other'
  status: 'active' | 'inactive'
  lastVisit: string
}
```

Mock records live in `src/modules/patients/data/patients.mock.ts`. The UI never reads that file directly. It calls `src/services/api/patient.api.ts`, which simulates backend latency and returns typed data.

## Local Setup

Install dependencies:

```bash
npm install
```

Create an environment file:

```bash
cp .env.example .env
```

Fill in Firebase values in `.env`.

```bash
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

Preview the production build locally:

```bash
npm run preview
```

## Firebase Setup

1. Open Firebase Console.
2. Select the project.
3. Go to Authentication.
4. Enable Email/Password sign-in provider.
5. Add the Firebase web app config values to `.env`.
6. For account creation, use `/signup` in the app or create users manually in Firebase Console.

The app reads Firebase config in `src/services/firebase/firebase.config.ts` through Vite environment variables. Variables prefixed with `VITE_` are exposed to the browser bundle, so do not put server-only secrets in them.

## Service Worker And Notifications

The service worker is located at:

```txt
public/sw.js
```

The app registers it from `src/app/providers/AppProviders.tsx`. When a patient is added, `src/services/notification.service.ts` asks for notification permission and shows:

```txt
New patient added
```

Notifications require browser permission and usually work best on `localhost` or HTTPS deployments.

## GitHub Checklist

Before pushing:

```bash
npm run lint
npm run build
```

Make sure these are not committed:

```txt
node_modules/
dist/
.env
.env.local
```

Commit these files:

```txt
src/
public/
package.json
package-lock.json
README.md
.env.example
.gitignore
tsconfig*.json
vite.config.ts
eslint.config.js
index.html
```

Recommended first commit:

```bash
git init
git add .
git commit -m "Build healthcare SaaS frontend"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add all `VITE_FIREBASE_*` variables in Project Settings.
7. Deploy.

### Netlify

1. Push the project to GitHub.
2. Import the repository in Netlify.
3. Build command: `npm run build`.
4. Publish directory: `dist`.
5. Add all `VITE_FIREBASE_*` variables in Site configuration.
6. Deploy.

### GitHub Pages

GitHub Pages can host the built Vite app, but client-side routing needs extra handling for refreshes on protected nested routes. Vercel or Netlify is simpler for this project.

## Architecture Notes

- UI components are reusable and typed.
- Feature code lives under `src/modules`.
- Business logic is kept out of components where practical.
- Patient analytics are derived in `src/utils/patientAnalytics.ts`.
- Patient data access is isolated in `src/services/api/patient.api.ts`.
- Firebase auth logic is isolated in `src/services/firebase/auth.service.ts`.
- Auth state lives in `src/app/store/auth.store.ts`.
- Patient state lives in `src/modules/patients/store/patient.store.ts`.

## Known Limitations

- Patient data is mock in-memory data and resets on browser refresh.
- Firebase Authentication is real, but there is no backend database yet.
- Service worker notifications depend on browser support and permission.
- Role-based access control is not implemented.

## Future Improvements

- Replace mock API with Firestore or a backend REST API.
- Add patient edit modal and search/filtering.
- Add role-based access for admin, clinician, and analyst users.
- Add unit tests with Vitest and React Testing Library.
- Add CI with GitHub Actions for lint/build checks.
