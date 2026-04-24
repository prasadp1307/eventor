# Eventor - Next.js Booking System

A production-ready Dynamic Event Management and Booking System built completely within Next.js App Router (Full-Stack).

## Core Technologies
- **Next.js**: App Router for advanced layouts and Server Components.
- **Tailwind CSS v4**: Utility-first CSS configured inline for glassmorphism styling and custom themes.
- **TypeScript**: Ensuring end-to-end type safety.
- **Zustand**: Client-side state hydration matching server configuration.
- **React Hook Form + Zod**: Complex dynamic validation for Event mutations.
- **Jose**: Standardized Edge-compatible JWT execution module.

## SSR vs ISR Justification
To implement robust event capacities correctly, **SSR (Server-Side Rendering) was strictly utilized over ISR (Incremental Static Regeneration) on targeted routes**. 
The Event details page (`/events/[id]`) implements `force-dynamic` rendering.
- *Why?* The available booking count (`bookedSlots` vs `maxAttendees`) changes constantly in real-time as users concurrently book. Serving an ISR cached version may falsely inform users there are openings for an event that has actually sold out. SSR guarantees the UI immediately reflects the server's snapshot preventing race conditions or checkout interruptions. Conversely, the root dashboard `/` uses standard server fetching because showing a slight staleness to general site visitors is an acceptable UI/UX trade-off for performance. 

## Auth Flow
The authentication system entirely protects the application state using **Mock JWTs** managed over `HttpOnly` cookies.
1. When a user creates an account (`/signup`) or authenticates (`/login`), the Route Handler generates a payload signed via `jose` and embeds it securely onto the `token` cookie.
2. `src/middleware.ts` intercepts all Next.js App router navigation loops and enforces authorization before evaluating protected routes.
3. Once SSR execution begins in `src/app/layout.tsx`, the cookie token is decrypted and explicitly dehydrated into a Zustand client-cache via `<AuthProvider>` so that Client components can dynamically mutate the layout (e.g. Navigation icons, dropdowns) seamlessly without flashes of unauthenticated content.

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Testing**
   The application maintains a minimal comprehensive unit/integration Jest environment wrapper over React Testing library.
   ```bash
   npm run test
   ```

Note: A `mock-data.json` file is generated locally to persist updates and mock an integrated SQL connection. 
