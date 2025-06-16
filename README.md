# React App Boilerplate - Intern Onboarding Guide

Welcome to our React application! This guide will help you get set up and understand the codebase.

## 🎯 What You'll Build

This is a modern web application with:
- **User Authentication** - Sign up, login, logout with Supabase
- **Payment System** - Credit card processing with Stripe + subscription tracking
- **Premium Content** - Protected features for paying customers
- **Responsive Design** - Works on desktop and mobile
- **Real-time Updates** - Powered by Supabase

## 🛠️ Tech Stack (What We Use)

| Technology | Purpose | Why We Use It |
|-----------|---------|---------------|
| **React 19** | Frontend framework | Industry standard, component-based |
| **TypeScript** | Type safety | Catches bugs before they happen |
| **Vite** | Build tool | Super fast development |
| **React Router 7** | Page navigation | Handle different pages/URLs |
| **Supabase** | Backend & Auth | Easy database and user management |
| **Stripe** | Payments | Secure credit card processing |
| **Tailwind CSS** | Styling | Utility-first CSS framework |

## 🚀 Quick Start (15 minutes)

### Step 1: Get the Code
```bash
# Clone the repository
git clone [your-repo-url]
cd boilerplate-vite

# Install dependencies
npm install
```

### Step 2: Set Up Your Environment
```bash
# Copy environment template
cp .env.example .env
```

**Get your API keys:**
1. **Supabase**: Go to [supabase.com](https://supabase.com) → Create project → Get URL & anon key
2. **Stripe**: Go to [stripe.com](https://stripe.com) → Create account → Get publishable key (test mode)

**Set up your database:**
3. **Database Tables**: Go to Supabase SQL Editor → Run the contents of `supabase-setup.sql`

**Add to your `.env` file:**
```env
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
```

### Step 3: Start Development
```bash
npm run dev
```
Open http://localhost:5173 in your browser!

## 📁 Project Structure (Where Everything Lives)

```
src/
├── components/          # Reusable UI pieces
│   ├── AuthForm.tsx    # Login/signup form
│   ├── PaymentForm.tsx # Credit card form
│   └── PaymentGate.tsx # Premium content protection
├── contexts/           # Global state management
│   └── PaymentContext.tsx # Payment status tracking
├── hooks/              # Custom React logic
│   └── useAuth.ts      # User authentication
├── lib/                # External service setup
│   ├── supabase.ts     # Database connection
│   └── stripe.ts       # Payment setup
├── pages/              # Different app screens
│   ├── Home.tsx        # Dashboard/welcome page
│   ├── Login.tsx       # Sign in page
│   ├── CreateAccount.tsx # Sign up page
│   ├── Payment.tsx     # Payment page
│   └── Premium.tsx     # Premium features page
├── App.tsx             # Main app component
└── main.tsx           # App entry point
```

**Additional files:**
- `supabase-setup.sql` - Database schema for payment tracking

## 🔄 How the App Works

### User Journey
1. **Visit app** → Redirected to login if not authenticated
2. **Create account** → Fill out form → Account created in Supabase
3. **Login** → Enter credentials → Redirected to home page
4. **Home page** → Shows subscription status (Free/Premium)
5. **Make payment** → Enter card details → Process with Stripe → Status updates
6. **Access premium** → Premium features now unlocked
7. **Logout** → Clear session → Back to login

### Authentication Flow
- `useAuth()` hook manages user state
- Protected routes check if user is logged in
- Automatic redirect to login if not authenticated

### Payment Flow
- `usePayment()` hook manages subscription state
- Stripe handles sensitive card data securely
- Payment status saved to Supabase database
- `<PaymentGate>` component protects premium content
- Success/error states provide user feedback

### Premium Content Protection
- Wrap any component with `<PaymentGate>` to require payment
- Non-paying users see upgrade prompt automatically
- Subscription status checked in real-time

## 🎨 Styling Guide

We use **Tailwind CSS** - a utility-first framework. Instead of writing custom CSS, you use classes:

```jsx
// Instead of custom CSS
<div className="bg-blue-500 text-white p-4 rounded">
  Hello World
</div>

// Common patterns in our app:
<button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
  Click Me
</button>
```

**Helpful Tailwind Classes:**
- `bg-blue-500` = blue background
- `text-white` = white text
- `p-4` = padding all sides
- `mx-auto` = center horizontally
- `flex` = flexbox layout
- `hover:bg-blue-700` = darker blue on hover

## 🧪 Development Workflow

### Daily Development
```bash
# Start your day
npm run dev          # Start development server

# Common commands
npm run build        # Build for production
npm run preview      # Preview production build
```

### Making Changes
1. **Edit files** in `src/` directory
2. **See changes instantly** in browser (hot reload)
3. **Check browser console** for errors
4. **Test your changes** by clicking around

### Adding New Features

**Add a new page:**
1. Create `src/pages/NewPage.tsx`
2. Add route in `src/App.tsx`
3. Add navigation link if needed

**Add a new component:**
1. Create `src/components/NewComponent.tsx`
2. Import and use in other components

**Protect content with payments:**
1. Wrap component: `<PaymentGate><YourComponent /></PaymentGate>`
2. Check payment status: `const { hasPaid } = usePayment()`

## 🔧 Common Tasks

### Task 1: Change the App Name
- Edit `src/App.tsx` → Find "My App" → Change to your name

### Task 2: Add a New Button
```jsx
<button 
  onClick={() => alert('Hello!')}
  className="px-4 py-2 bg-green-600 text-white rounded"
>
  Click Me
</button>
```

### Task 3: Create Premium Content
```jsx
import { PaymentGate } from '../components/PaymentGate'

function MyPage() {
  return (
    <div>
      <h1>Everyone can see this</h1>
      
      <PaymentGate>
        <div>Only paying customers see this!</div>
      </PaymentGate>
    </div>
  )
}
```

### Task 4: Style Something
- Add Tailwind classes to change colors, spacing, etc.
- Use [Tailwind docs](https://tailwindcss.com/docs) for reference

## 🐛 Troubleshooting

**"Module not found" error?**
- Check file paths and imports
- Restart dev server: `Ctrl+C` then `npm run dev`

**Authentication not working?**
- Check `.env` file has correct Supabase keys
- Verify Supabase project is active

**Payments not working?**
- Check Stripe publishable key in `.env`
- Ensure using test mode (not live keys)
- Verify `supabase-setup.sql` was run in Supabase

**Premium content not showing?**
- Check if payment was processed successfully
- Verify `user_payments` table exists in Supabase
- Check browser console for errors

**Styling looks wrong?**
- Check for typos in Tailwind classes
- Verify import of `src/index.css`

## 📚 Learning Resources

### React Basics
- [React Official Tutorial](https://react.dev/learn)
- [React Hooks Guide](https://react.dev/reference/react)

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React + TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind Cheat Sheet](https://tailwindcomponents.com/cheatsheet/)

### Payments & Supabase
- [Stripe Documentation](https://stripe.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Payment Integration Guide](https://stripe.com/docs/payments/quickstart)

## 🆘 Getting Help

1. **Check browser console** for error messages
2. **Read error messages carefully** - they often tell you exactly what's wrong
3. **Ask questions** - better to ask than struggle alone!
4. **Use debugging tools** - React DevTools, browser inspector

## 🎯 Your First Tasks

### Beginner Tasks (Start Here!)
1. **Get the app running** locally
2. **Set up database** - Run `supabase-setup.sql` in Supabase
3. **Create a test account** and login
4. **Change the app title** to include your name
5. **Add a button** that shows an alert with your name

### Intermediate Tasks
6. **Test the payment flow** - Try making a test payment
7. **Access premium features** - Visit `/premium` after payment
8. **Create premium content** - Add `<PaymentGate>` to protect content
9. **Style components** - Use Tailwind to customize appearance
10. **Add a new premium page** - Create and protect a new feature

### Advanced Tasks
11. **Customize payment flow** - Change payment amounts or add plans
12. **Add subscription management** - Cancel/reactivate subscriptions
13. **Create user dashboard** - Show payment history and status
14. **Add email notifications** - Send welcome/payment confirmation emails

Welcome to the team! 🎉
