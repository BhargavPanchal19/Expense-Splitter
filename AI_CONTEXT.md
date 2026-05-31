# AI_CONTEXT.md

# Project Overview

## Project Name

Expense Splitter

## Assignment Context

This project was built as part of an internship assignment requiring a simplified clone of Splitwise.

The objective was not to recreate every Splitwise feature but to identify the core workflows, define a realistic MVP, and build a deployable product within a limited time frame.

The application allows users to:

* Create accounts
* Add friends
* Create groups
* Add expenses
* Split expenses equally
* Calculate balances
* Record settlements
* Track activity history

The project is deployed as a web application and supports mobile devices through Expo React Native.

---

# Product Understanding

Splitwise is an expense-sharing platform that helps users manage shared costs with friends, roommates, couples, and travel groups.

Core Splitwise workflows include:

1. User authentication
2. Friend management
3. Group creation
4. Expense tracking
5. Balance calculation
6. Debt settlement
7. Activity history

The MVP focused on replicating these essential workflows while excluding advanced features.

---

# Product Goals

The primary goals were:

* Simplify expense tracking among friends and groups
* Provide transparent balance calculations
* Enable users to settle debts
* Maintain a simple and intuitive user experience
* Build a production-ready Firebase-backed application

---

# User Personas

## Student Group

Students sharing food, travel, and event expenses.

## Roommates

Flatmates sharing rent, groceries, and household bills.

## Travel Group

Friends sharing expenses during trips.

## Couples

Partners managing shared expenses.

---

# User Stories

### Authentication

* As a user, I want to create an account.
* As a user, I want to log into the application.
* As a user, I want to remain logged in across sessions.

### Friends

* As a user, I want to add friends by email.
* As a user, I want to add friends by phone number.
* As a user, I want to invite friends using QR codes.
* As a user, I want to accept or reject friend requests.

### Groups

* As a user, I want to create a group.
* As a user, I want to add members to a group.
* As a user, I want to view all groups I belong to.

### Expenses

* As a user, I want to add expenses.
* As a user, I want to select who paid.
* As a user, I want expenses split equally.

### Balances

* As a user, I want to see who owes me money.
* As a user, I want to see whom I owe.

### Settlements

* As a user, I want to record repayments.
* As a user, I want balances updated automatically.

---

# Functional Requirements

## Authentication

* Email/password signup
* Email/password login
* Logout
* Profile management

## Friends

* Friend search
* Friend requests
* QR invitations
* Friend code invitations

## Groups

* Create group
* Add members
* Delete group
* View members

## Expenses

* Create expense
* Expense categories
* Equal split

## Settlements

* Record payments
* Update balances

## Activity Feed

* Expense activity
* Group activity
* Settlement activity

---

# Non Functional Requirements

* Responsive design
* Realtime synchronization
* Mobile compatibility
* Web deployment
* Secure Firestore access
* Fast navigation

---

# Architecture

## Frontend

* Expo
* React Native
* Expo Router

## Backend

* Firebase Authentication
* Cloud Firestore

## State Management

* AuthContext
* DataContext
* ThemeContext

## Local Storage

* AsyncStorage

---

# Folder Structure

artifacts/mobile

* app/
* components/
* context/
* services/
* utils/
* config/

firebase/

* firestore.rules
* firestore.indexes.json

---

# Database Schema

## users

Stores user profiles and friend codes.

## friends

Stores accepted friend relationships.

## friendRequests

Stores pending, accepted, and rejected requests.

## groups

Stores group information and member references.

## expenses

Stores expense records and split information.

## settlements

Stores debt repayment records.

## reminders

Stores reminder metadata.

---

# Authentication Flow

1. User signs up.
2. Demo verification code is shown.
3. Firebase account is created.
4. Firestore user profile is created.
5. User is redirected to the application.

Login:

1. User enters credentials.
2. Firebase validates credentials.
3. Session persists using AsyncStorage.

---

# Friend Flow

1. User searches by email or phone.
2. Friend request is created.
3. Recipient accepts request.
4. Bidirectional friendship documents are created.
5. Friend appears in both users' friend lists.

Alternative flows:

* QR code invitation
* Friend code invitation

---

# Group Flow

1. User creates a group.
2. Initial members are selected.
3. Group document is created.
4. Members subcollection is populated.
5. Expenses can be added to the group.

Supported group types:

* Trip
* Home
* Couple
* Other

---

# Expense Flow

1. User selects group.
2. User enters amount.
3. User enters title.
4. User selects payer.
5. Members are included.
6. Expense is stored in Firestore.
7. Balances are recalculated.

---

# Balance Calculation Logic

Amounts are stored in cents to avoid floating-point issues.

For each expense:

* Total amount is divided equally.
* Payer receives credit.
* Participants receive debt.

The application computes:

* Pairwise balances
* Group balances
* Simplified debt recommendations

---

# Settlement Logic

Settlement records contain:

* Paid By
* Paid To
* Amount
* Timestamp

After settlement:

* Balance calculations are recomputed.
* Debt relationships are reduced accordingly.

---

# Security Considerations

Firestore security rules ensure:

* Users can only access their own data.
* Group members can access group expenses.
* Settlement records are limited to participants.
* Unauthorized access is blocked.

---

# Deployment Architecture

Frontend:

* Expo Web Export

Hosting:

* Vercel

Backend:

* Firebase Authentication
* Cloud Firestore

---

# Testing Strategy

Manual testing was performed for:

* Authentication
* Friend requests
* Group creation
* Expense creation
* Balance calculations
* Settlements
* Web deployment

No automated testing framework was implemented.

---

# Known Limitations

* Equal split only in UI
* No real OTP verification
* No push notifications
* No payment gateway
* No expense edit/delete flow
* Missing expense detail screen
* Manual testing only
* Notifications and Security pages are placeholders

---

# Trade-Offs

## Firebase First Architecture

Chosen for rapid development and realtime updates.

## Equal Split Only

Chosen to reduce implementation complexity.

## Simulated Verification

Chosen to avoid email service integration.

## Manual Testing

Chosen due to limited project timeline.

---

# Future Improvements

* Exact split support
* Percentage split support
* Expense editing
* Expense deletion
* Real email verification
* Push notifications
* Payment integrations
* Automated testing
* Analytics dashboard
* Recurring expenses

---

# Conclusion

Expense Splitter successfully delivers the core Splitwise experience by allowing users to manage shared expenses, track balances, and settle debts using a Firebase-powered realtime architecture while maintaining a scope achievable within the assignment timeline.
