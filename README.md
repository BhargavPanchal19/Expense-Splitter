# Expense Splitter

A **Splitwise-style** shared expense app built as an internship assignment: friends, groups, equal-split expenses, balances, settle-up, and activity — on **iOS, Android, and Web** from one codebase.

The production app lives in **`artifacts/mobile`**. Data is stored in **Firebase Authentication** and **Cloud Firestore** (not the optional Express/Postgres packages in this monorepo).

---

## Features

| Area        | Implemented                                                                    |
| ----------- | ------------------------------------------------------------------------------ |
| Auth        | Email/password sign up, login, logout, profile edit                            |
| Friends     | Add by email/phone, friend requests, accept/decline, pairwise balance          |
| Invite      | Friend code, QR scan (`expo-camera`), paste link on web                        |
| Groups      | Create (trip/home/couple/other), members, expenses, balances, settings, delete |
| Expenses    | Title, amount, category, payer, **equal split** among selected members         |
| Settlements | Record who paid whom (reduces balances)                                        |
| Activity    | Feed from groups, expenses, settlements, reminders                             |
| Theme       | Light / dark / system                                                          |
| Web         | Static export deployable on Vercel                                             |

**Not implemented (honest scope):** real email OTP (signup uses a **demo** code), unequal splits in UI, expense detail screen, push notifications, Account → Notifications/Security screens.

---

## Tech stack

| Layer                    | Technology                                               |
| ------------------------ | -------------------------------------------------------- |
| App                      | Expo 54, React 19, React Native 0.81, expo-router 6      |
| Auth & DB                | Firebase Auth, Cloud Firestore                           |
| Local cache              | AsyncStorage                                             |
| Monorepo                 | pnpm workspaces                                          |
| Web hosting              | Vercel (Expo `export --platform web`)                    |
| Scaffold (unused by app) | Express 5, Drizzle/Postgres, OpenAPI — health check only |

---

## AI tools used

This project was built with **AI-assisted development** (primarily **Cursor** with an AI coding agent). AI was used as a **pair-programming assistant**, not as an autonomous author.

| How AI was used    | Examples                                                                |
| ------------------ | ----------------------------------------------------------------------- |
| **Scaffolding**    | Expo Router layout, context providers, Firestore service patterns       |
| **Implementation** | `firestoreStore.ts`, balance utilities, friend QR flow, tab navigation  |
| **Debugging**      | Web full-page reload on tab clicks, camera on web, Vercel SPA rewrites  |
| **Documentation**  | `BUILD_PLAN.md`, `AI_CONTEXT.md`, this README (from actual code review) |

**Human decisions (not delegated to AI):**

- **Firebase-first** backend instead of wiring the monorepo Express/Postgres scaffold into the mobile app
- **3-day MVP scope:** equal splits only, simulated signup verification, web deploy priority
- **Product positioning:** Splitwise-style **functional clone**, not full feature parity

**Reviewer note:** All AI-generated code was reviewed against Firestore security rules and manual test flows before demo. See `BUILD_PLAN.md` for scope, tradeoffs, and collaboration process.

---

## Prerequisites

- **Node.js** 20+ (22/24 recommended)
- **pnpm** 9+ (`npm install -g pnpm`)
- **Firebase CLI** (optional, for deploying rules): `npm install -g firebase-tools`
- **Expo Go** (optional, for physical device testing) or iOS Simulator / Android emulator
- A **Firebase project** with Auth (Email/Password) and Firestore enabled
  - This repo is configured for project **`splitwise-72d92`** (see `.firebaserc`)

---

## Repository structure

Expense-Splitter/
│
├── artifacts/
│ │
│ ├── mobile/ # Main application (Production App)
│ │ │
│ │ ├── app/ # Expo Router screens and navigation
│ │ │ ├── (auth)/
│ │ │ │ ├── login.tsx
│ │ │ │ ├── register.tsx
│ │ │ │ └── verify.tsx
│ │ │ │
│ │ │ ├── (tabs)/
│ │ │ │ ├── friends.tsx
│ │ │ │ ├── groups.tsx
│ │ │ │ ├── activity.tsx
│ │ │ │ └── account.tsx
│ │ │ │
│ │ │ ├── expenses/
│ │ │ ├── friends/
│ │ │ ├── groups/
│ │ │ └── \_layout.tsx
│ │ │
│ │ ├── components/ # Reusable UI components
│ │ │ ├── ExpenseTile.tsx
│ │ │ ├── FriendTile.tsx
│ │ │ ├── GroupTile.tsx
│ │ │ ├── BalanceCard.tsx
│ │ │ ├── ChartsModal.tsx
│ │ │ ├── FriendCodeScreen.tsx
│ │ │ └── FriendScanCamera.tsx
│ │ │
│ │ ├── context/ # Global state management
│ │ │ ├── AuthContext.tsx
│ │ │ ├── DataContext.tsx
│ │ │ └── ThemeContext.tsx
│ │ │
│ │ ├── services/ # Firebase data layer
│ │ │ └── firestoreStore.ts
│ │ │
│ │ ├── utils/ # Business logic utilities
│ │ │ ├── balanceCalculator.ts
│ │ │ ├── currency.ts
│ │ │ └── friendCode.ts
│ │ │
│ │ ├── config/
│ │ │ └── firebase.ts # Firebase initialization
│ │ │
│ │ └── vercel.json # Web deployment configuration
│ │
│ └── api-server/ # Express scaffold (not used in production)
│ └── health endpoint only
│
├── firebase/
│ ├── firestore.rules # Firestore security rules
│ └── firestore.indexes.json # Firestore indexes
│
├── lib/
│ └── db/ # Drizzle schema scaffold (unused)
│
├── README.md
├── BUILD_PLAN.md
└── AI_CONTEXT.md

Architecture Flow

User Interface (Expo Router Screens)
│
▼
React Components
│
▼
Context Layer
(AuthContext, DataContext, ThemeContext)
│
▼
Service Layer
(firestoreStore.ts)
│
▼
Firebase Authentication

- Cloud Firestore
  │
  ▼
  Realtime Updates (onSnapshot)
  │
  ▼
  UI Refresh
