# Claude AI Assistant Context

This file provides context for Claude AI assistant when working on this project.

## Project Overview

This is a modern React application boilerplate built with:

- **Vite** - Fast build tool and dev server
- **React 19** with TypeScript
- **React Router 7** - Client-side routing
- **Supabase** - Authentication and backend services
- **Stripe** - Payment processing
- **Tailwind CSS** - Utility-first styling

## Architecture

### Authentication Flow

- Uses Supabase Auth for user management
- Custom `useAuth()` hook in `src/hooks/useAuth.ts` provides auth state
- Protected routes redirect unauthenticated users to login
- Auth forms support both sign in and sign up

### Payment Integration

- Stripe Elements for secure payment processing
- Payment form component with card validation
- Handles success/error states gracefully
- **Payment Context** - Global payment state management with `usePayment()` hook
- **Payment Gate** - Component wrapper that protects premium content
- **Supabase Integration** - Payment status stored in `user_payments` table

### Routing Structure

- `/` - Home page (protected, requires auth) - Shows subscription status
- `/login` - Sign in page
- `/create-account` - Sign up page
- `/payment` - Payment processing (protected)
- `/premium` - Premium features page (requires active subscription)

## Key Files and Directories

```
src/
├── components/
│   ├── AuthForm.tsx       # Reusable auth form component
│   ├── PaymentForm.tsx    # Stripe payment form
│   └── PaymentGate.tsx    # Payment protection wrapper
├── contexts/
│   └── PaymentContext.tsx # Payment state management
├── hooks/
│   └── useAuth.ts         # Authentication hook
├── lib/
│   ├── supabase.ts        # Supabase client configuration
│   └── stripe.ts          # Stripe configuration
├── pages/
│   ├── Home.tsx           # Home page component (shows subscription status)
│   ├── CreateAccount.tsx  # Sign up page
│   ├── Login.tsx          # Sign in page
│   ├── Payment.tsx        # Payment page
│   └── Premium.tsx        # Premium features page
├── App.tsx                # Main app with routing and PaymentProvider
└── main.tsx               # App entry point
```

Additional files:
- `supabase-setup.sql` - Database schema for payment tracking

## Environment Variables

Required environment variables (see `.env.example`):

- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anonymous key
- `VITE_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

## Code Style

- Uses TypeScript for type safety
- Functional components with hooks
- Tailwind CSS for styling
- ESLint/Prettier for code formatting (configured by user)

## Authentication Implementation

The `useAuth` hook provides:

- `user` - Current user object or null
- `session` - Current session object or null
- `loading` - Loading state during auth operations
- `signUp(email, password)` - Sign up new user
- `signIn(email, password)` - Sign in existing user
- `signOut()` - Sign out current user

## Payment Implementation

The payment system includes:

### Stripe Integration
- Secure card input with validation using Stripe Elements
- Payment method creation and processing
- Error handling for failed payments
- Success state management

### Payment Context (`PaymentContext.tsx`)
The `usePayment` hook provides:
- `hasPaid` - Boolean indicating if user has made any payment
- `subscriptionStatus` - Current status: 'active', 'inactive', 'canceled', or null
- `lastPaymentDate` - Date of most recent payment
- `loading` - Loading state during payment operations
- `refreshPaymentStatus()` - Refresh payment status from database
- `markAsPaid(paymentData)` - Mark user as paid after successful payment

### Payment Gate Component
- `<PaymentGate>` - Wrapper that protects premium content
- `requireActive` prop - Require active subscription vs any payment
- Custom fallback UI for non-paying users
- Automatic redirect to upgrade page

### Database Schema
- `user_payments` table in Supabase
- Tracks payment history, subscription status, and metadata
- Row-level security ensures users only see their own payments
- Automatic timestamp management

## Important Notes

- All routes except `/login` and `/create-account` require authentication
- `/premium` route requires active subscription (protected by PaymentGate)
- Payment form uses a test amount of $29.99 (2999 cents)
- Supabase handles user sessions automatically
- Payment status is tracked in Supabase `user_payments` table
- App supports both path aliases (`~/`) and relative imports
- Uses modern React patterns (no class components)
- PaymentProvider wraps the entire app to provide payment context

## Common Tasks

**Adding a new page:**

1. Create component in `src/pages/`
2. Add route in `App.tsx`
3. Update navigation if needed

**Adding authentication to a page:**

- Wrap route element with auth check: `user ? <Page /> : <Navigate to="/login" />`

**Adding payment protection to a page:**

- Wrap component with `<PaymentGate><YourComponent /></PaymentGate>`
- For routes: `element={user ? <PaymentGate><Page /></PaymentGate> : <Navigate to="/login" />}`
- Use `requireActive={false}` to allow any payment (not just active subscriptions)

**Checking payment status in components:**

```tsx
import { usePayment } from '~/contexts/PaymentContext'

function MyComponent() {
  const { hasPaid, subscriptionStatus, loading } = usePayment()
  
  if (hasPaid && subscriptionStatus === 'active') {
    return <PremiumFeature />
  }
  return <FreeVersion />
}
```

**Styling components:**

- Use Tailwind utility classes
- Follow existing component patterns for consistency

**API integration:**

- Use Supabase client from `src/lib/supabase.ts`
- Follow patterns in `useAuth` hook for async operations
- Payment data automatically syncs with Supabase via PaymentContext

**Database setup:**

- Run `supabase-setup.sql` in your Supabase SQL editor to create payment tables
- Ensure Row Level Security is enabled for user data protection

## Development Powerhouse Setup

This project is configured with Claude Code MCP servers for enhanced development productivity:

### Available MCP Servers

- **Context7** - Real-time documentation retrieval (✓ Active)
- **Serena** - Semantic code search and editing (Installed)
- **Sequential Thinking** - Structured reasoning for technical decisions (Installed)

### Enhanced Development Workflow

#### `/go` Command Pattern
Use the `/go [feature specification]` pattern to trigger structured feature development:

1. **Define Scope** - Start with clear verbal specification of the feature
2. **Break Down** - Use Sequential Thinking to decompose complex features
3. **Research** - Leverage Context7 for real-time API documentation
4. **Search** - Use Serena for semantic code pattern discovery
5. **Implement** - Let Claude synthesize code with full context

#### Example Usage:
```
/go Implement user profile management with avatar upload, profile editing, and privacy controls
```

#### Compound Development Benefits:
- 60-70% reduction in complex feature development time
- Improved code quality through context-aware suggestions
- Reduced mental overhead via structured thinking
- More trustworthy AI assistance with real-time docs

#### Voice-to-Code Integration (Optional)
Consider adding WisprFlow for voice-driven development:
- Faster feature specification iterations
- More contextual planning discussions
- Natural language to code translation

### Development Best Practices

1. **Start with Clear Scope** - Spend time upfront defining project boundaries
2. **Use Structured Thinking** - Break complex problems into logical steps
3. **Leverage Documentation** - Context7 eliminates "is this the old API?" moments
4. **Pattern Recognition** - Use Serena to find similar implementations
5. **Iterative Refinement** - Build features incrementally with AI feedback

### Workflow Commands

- `npm run dev` - Start development server with hot reload
- `npm run build` - Production build with type checking
- `npm run preview` - Test production build locally
- `npm run lint` - Code quality checks
- `npm run typecheck` - TypeScript validation (if available)
