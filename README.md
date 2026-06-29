# Internal Ticket Management System

A modern internal ticket management system built with Next.js, TypeScript and React.

The application allows internal support teams to create, view, search and manage support tickets through a clean and responsive interface. It includes mock authentication, protected routes, ticket creation, ticket detail view, status updates, ticket deletion, comment management, status filtering, loading states and error handling.

## 1. Prerequisites

Before running the project, make sure the following tools are installed:

- Node.js v18+
- npm
- Git

Check versions:

```bash
node -v
npm -v
git --version
```

## 2. Setup Instructions

### Clone repository

```bash
git clone https://github.com/LDien/internal-ticket-management-system.git
```

### Move into project folder

```bash
cd internal-ticket-management-system
```

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Open browser

```txt
http://localhost:3000
```

The root route automatically redirects users based on authentication status:

```txt
Unauthenticated user -> /login
Authenticated user   -> /tickets
```

## 3. Demo Account

This project uses mock authentication.

You can use any valid email and any password with at least 6 characters.

Example:

```txt
Email: admin@example.com
Password: 123456
```

After login, a mock authentication token is stored in a cookie named:

```txt
auth-token
```

The cookie is used by Next.js Middleware to protect private routes.

## 4. Features

### Authentication & Route Protection

The application includes:

- Login form validation using React Hook Form
- Schema validation using Zod
- Cookie-based mock authentication
- Protected routes using Next.js Middleware
- Automatic redirect to login page when unauthenticated
- Redirect back to the intended protected page after login
- Logout functionality

Protected routes:

```txt
/tickets
/tickets/create
/tickets/[id]
```

### Ticket Management

Users can:

- View all tickets
- Search tickets by title
- Filter tickets by status
- Create new tickets
- View ticket details
- Update ticket status
- Delete tickets

Available ticket statuses:

```txt
Open
In Progress
Done
```

Newly created tickets are added to the top of the ticket list by default.

### Status Filtering

The ticket list supports filtering by status:

- All Statuses
- Open
- In Progress
- Done

This helps users quickly manage tickets based on their current progress.

### Comment System

Each ticket supports comments.

Users can:

- View comments for a ticket
- Add new comments
- See the updated comment list after adding a comment

Comments are stored in the mock API data during the current app session.

### Mock Data Handling

The application does not use a real backend or database.

Ticket and comment data are stored in module-level arrays inside:

```txt
src/lib/mock-api.ts
```

The mock API simulates real API behavior, including:

- Fetching ticket list
- Searching tickets
- Fetching ticket detail
- Creating tickets
- Updating ticket status
- Deleting tickets
- Adding comments
- Simulated network delay
- Error handling

### Loading Experience

To improve user experience, the app displays loading UI while data is being fetched.

Included loading states:

- Ticket list skeleton
- Ticket detail skeleton
- Stable search experience using TanStack Query placeholder data

### Error Handling

The application includes user-friendly error states:

- Error card for ticket list loading failure
- Error card for ticket detail loading failure
- Retry button for failed queries
- 404 message when a ticket is not found
- Inline error message when creating a ticket fails
- Inline error message when deleting a ticket fails
- Inline error message when adding a comment fails

## 5. Project Architecture

```txt
src/
│
├── app/
│   ├── login/
│   │   └── page.tsx
│   │
│   ├── tickets/
│   │   ├── page.tsx
│   │   ├── create/
│   │   │   └── page.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   │
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── CommentList.tsx
│   ├── ErrorCard.tsx
│   ├── Providers.tsx
│   ├── SkeletonList.tsx
│   └── StatusBadge.tsx
│
├── hooks/
│   ├── useAddComment.ts
│   ├── useCreateTicket.ts
│   ├── useDeleteTicket.ts
│   ├── useTicket.ts
│   ├── useTickets.ts
│   └── useUpdateStatus.ts
│
├── lib/
│   ├── api.ts
│   ├── mock-api.ts
│   ├── utils.ts
│   └── validations.ts
│
├── types/
│   └── index.ts
│
└── middleware.ts
```

## 6. Application Flow

```txt
Open App
   ↓
Middleware checks auth-token cookie
   ↓
Unauthenticated user -> /login
Authenticated user   -> /tickets
   ↓
Ticket list is fetched with TanStack Query
   ↓
User can search, filter, create, view, update status, delete ticket
   ↓
Custom hooks call lib/api.ts
   ↓
lib/api.ts calls mock-api.ts
   ↓
Mock API updates in-memory data
   ↓
TanStack Query invalidates related queries
   ↓
UI automatically updates
```

## 7. Technologies Used

### Framework

- Next.js 14
- React
- TypeScript

### Styling

- Tailwind CSS
- shadcn/ui
- lucide-react icons

### Forms & Validation

- React Hook Form
- Zod
- @hookform/resolvers

### Server State Management

- TanStack Query

### API Layer

- Axios instance
- Frontend mock API

### Authentication

- Cookie-based mock authentication
- Next.js Middleware

## 8. Mock API Explanation

The mock API is located in:

```txt
src/lib/mock-api.ts
```

Main functions:

```txt
getTickets(search?)
getTicketById(id)
createTicket(data)
updateTicketStatus(id, status)
deleteTicket(id)
addComment(ticketId, content)
```

The mock API uses in-memory arrays:

```txt
tickets
comments
```

When a ticket is created, it is added to the beginning of the ticket list.

When a ticket is deleted, all comments belonging to that ticket are also removed.

Because the data is stored in memory, newly created tickets, updated statuses, deleted tickets and comments are only available during the current running session.

When the app reloads or restarts, mock data returns to the initial seed data.

The API abstraction layer is located in:

```txt
src/lib/api.ts
```

This makes it easier to replace the mock API with a real backend API later.

## 9. Validation Rules

### Login

```txt
Email: required, valid email format
Password: required, minimum 6 characters
```

### Create Ticket

```txt
Title: required, maximum 100 characters
Description: required
```

### Comment

```txt
Content: required
```

## 10. How to Trigger Error States

To manually test error UI, temporarily throw an error inside a mock API function.

Example in `src/lib/mock-api.ts`:

```ts
throw createApiError("Failed to load tickets", 500);
```

You can place it inside `getTickets` to test the ticket list error state.

Then open:

```txt
http://localhost:3000/tickets
```

The app should show an error card with a retry button.

To test 404 handling, open a ticket detail URL with an invalid ID:

```txt
http://localhost:3000/tickets/invalid-id
```

The app should display the ticket not found state.

Remember to remove temporary error code after testing.

## 11. Build & Verification

### TypeScript Validation

```bash
npx tsc --noEmit
```

### Production Build

```bash
npm run build
```

A successful build confirms:

- No TypeScript errors
- No compile errors
- Pages can be optimized for production
- Middleware is included in the production build

## 12. Known Limitations

- Authentication is mocked and does not verify real user credentials.
- Data is stored in memory, not in a real database.
- New tickets, deleted tickets, status updates and comments are reset when the app reloads or restarts.
- There is no real backend API.
- Error states are manually simulated in the mock API.
- The app does not include user roles or permission levels.
- The app does not include full ticket editing beyond status updates.

## 13. Future Improvements

Possible improvements:

- Connect the app to a real backend API
- Add database persistence
- Add toast notifications
- Add pagination for large ticket lists
- Add automated tests for forms, hooks and route protection
- Add user roles for admin and support staff
- Add full ticket editing
- Add advanced filters

## 14. GitHub Repository

Repository URL:

https://github.com/LDien/internal-ticket-management-system

## Author

Student: Phung Lam Dien
Student ID: CE171407

Project: Internal Ticket Management System

Built for Frontend Intern Assignment using Next.js, TypeScript and React.
