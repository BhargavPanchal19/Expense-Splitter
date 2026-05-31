# BUILD_PLAN.md

**Project:** Expense Splitter (Splitwise-style clone)  
**Assignment context:** Company asked for a **close functional clone** of Splitwise-style shared expense management.  
**Timeline assumed:** ~3 days (MVP → deployable web + Firebase backend)  
**Primary deliverable:** `artifacts/mobile` (Expo 54, React Native, Web)

---

## 1. Product Research

### How I studied Splitwise

Before writing code, I studied Splitwise as a **reference product** (app store listing, public UX patterns, and hands-on use of the core flows):

- **Onboarding:** account creation, optional profile details.
- **Social graph:** add friends (contacts, email, link/QR-style invites).
- **Groups:** trip/home/couple-style shared ledgers.
- **Expenses:** who paid, who shares, split types (equal is the default mental model).
- **Balances:** “you owe / you are owed” per friend and per group.
- **Settle up:** record that money changed hands (reduces balances).
- **Activity:** chronological feed of group and friend events.

I did **not** attempt to reverse-engineer Splitwise’s full backend or copy proprietary assets. The goal was **workflow parity for a demo**, not a pixel-perfect or legal clone.

### What I learned

| Splitwise concept | User value |
|-------------------|------------|
| Shared ledger | Everyone sees the same truth for a trip/household. |
| Payer vs participants | One person pays; others owe their share. |
| Running balances | Users care about net position, not every line item in isolation. |
| Settlements | Paying back is a separate event from “adding an expense.” |
| Groups vs 1:1 | Groups aggregate many people; friends view is pairwise. |
| Low friction add-friend | QR/link codes reduce typing emails on mobile. |

**Technical lesson for a short build:** Splitwise’s complexity is in **split math**, **consistency across devices**, and **scale**. For 3 days, a **Firebase-first client** with explicit balance functions and Firestore rules is more achievable than a custom Postgres API + admin panel.

### Workflows identified

**Must-have (clone credibility):**

1. Sign up / sign in / sign out  
2. Add friend (identifier or code) → request → accept  
3. Create group → add members → add expense (equal split)  
4. View balances → record settlement  
5. Activity-style history  
6. Web deploy for demo without app store

**Nice-to-have (if time permits):**

- QR / friend code (`Scan` + `My code`)  
- Category breakdown charts  
- Debt simplification display in groups  
- Dark/light theme  

**Explicitly out of scope for 3 days:**

- Multi-currency, receipts, comments, recurring bills  
- Real SMS/email OTP, push notifications  
- Unequal split UI (exact / %)  
- Full Splitwise settings (notifications, security, integrations)  
- Custom REST API + PostgreSQL for the mobile app  

### Product assumptions

1. **Single currency (INR-style display, stored as integer cents)** — no FX.  
2. **One logged-in user per device session** — Firebase Auth is enough.  
3. **Friends must already be registered** — lookup by email/phone or friend code.  
4. **Equal split is sufficient** for the assignment demo (most common Splitwise path).  
5. **“Remind” = stored reminder document** — not a real push notification.  
6. **Web is a first-class demo target** (Vercel), not only native store builds.  
7. **Small trusted groups** — loading `users` for pickers is acceptable at internship scale.  
8. **Company evaluates process + working app**, not 100% feature parity with Splitwise.

---

## 2. Final Scope

### What I chose to build

| Area | Delivered |
|------|-----------|
| **Auth** | Email/password (Firebase Auth), profile in Firestore |
| **Signup UX** | 3-step flow with **simulated** email code (demo only) |
| **Friends** | Add by email/phone, pending requests, accept/reject, pairwise balance |
| **Friend invite** | Friend code, QR (`expo-camera`), paste link on web |
| **Groups** | Create (type: trip/home/couple/other), members, settings, delete |
| **Expenses** | Add with title, amount, category, payer, **equal split** |
| **Settlements** | Record payer → payee, group or non-group |
| **Balances** | `calculatePairBalance`, group balances, `simplifyDebts` **display** |
| **Activity** | Feed built from expenses, groups, settlements, reminders |
| **Account** | Profile edit, appearance (light/dark/system) |
| **Data** | Firestore + realtime `onSnapshot` + AsyncStorage cache |
| **Security** | `firebase/firestore.rules` (member/participant checks) |
| **Deploy** | Expo web export → **Vercel** (`artifacts/mobile/vercel.json`) |

### What I chose not to build

| Item | Reason |
|------|--------|
| Postgres + Express as app backend | Time; Firebase covers auth + sync for MVP |
| Full OpenAPI CRUD | Only `GET /api/healthz` exists in scaffold |
| Exact / percentage split UI | `calculateSplitAmounts` exists but **not wired** to add-expense screen |
| Expense detail/edit/delete screen | Route `/expenses/[id]` referenced but **screen not implemented** |
| Real email verification | Simulated OTP sufficient for demo |
| Push notifications / email reminders | Requires FCM/SendGrid + backend jobs |
| Notifications & Security account menus | UI placeholders only |
| Automated test suite | Manual QA within 3-day window |
| App Store / Play Store release | Web + Expo dev build enough for review |

### Why this is achievable in 3 days

| Day | Focus | Outcome |
|-----|--------|---------|
| **Day 1** | Product scope, Firebase project, auth, Firestore schema + rules, basic navigation (tabs) | Login works; data model defined |
| **Day 2** | Friends, groups, add expense, Firestore service layer, balance utilities | Core Splitwise loop works end-to-end |
| **Day 3** | Settlements, activity, QR/code, polish, web export, Vercel, fix web navigation/camera | Deployable URL for company demo |

**Scope levers that made 3 days realistic:**

- **No custom server** for business logic — client talks to Firestore directly.  
- **One split mode in UI** (equal) — covers most demo scenarios.  
- **Reuse Expo Router + Context** — no Redux/codegen integration in screens.  
- **Monorepo scaffold** (api-server, db) left unused rather than half-integrated.  
- **Accept “good enough” UX** on signup OTP and group rename persistence.

---

## 3. Architecture

### Tech stack

| Layer | Choice |
|-------|--------|
| Monorepo | pnpm workspaces |
| Mobile/Web app | Expo ~54, React 19.1, React Native 0.81, expo-router ~6 |
| Styling / UI | React Native StyleSheet, Inter fonts, Ionicons |
| Auth | Firebase Authentication (email/password) |
| Database | Cloud Firestore |
| Local cache | AsyncStorage (per-user keys in `DataContext`) |
| Realtime | Firestore `onSnapshot` in `subscribeUserData` |
| Web hosting | Vercel (static `dist` from `expo export --web`) |
| Scaffold (unused by app) | Express 5, Drizzle, OpenAPI/Orval, Vite mockup-sandbox |

### Database schema (Firestore — production path)
