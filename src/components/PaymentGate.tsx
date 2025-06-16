import type { ReactNode } from "react";
import { Link } from "react-router";
import { usePayment } from "~/contexts/PaymentContext";

interface PaymentGateProps {
  children: ReactNode;
  fallback?: ReactNode;
  requireActive?: boolean;
}

export function PaymentGate({
  children,
  fallback,
  requireActive = true,
}: PaymentGateProps) {
  const { hasPaid, subscriptionStatus, loading } = usePayment();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Checking subscription status...</div>
      </div>
    );
  }

  const hasValidSubscription = requireActive
    ? hasPaid && subscriptionStatus === "active"
    : hasPaid;

  if (!hasValidSubscription) {
    return fallback || <DefaultPaymentRequired />;
  }

  return <>{children}</>;
}

function DefaultPaymentRequired() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Subscription Required
          </h2>

          <p className="text-gray-600 mb-6">
            This feature requires an active subscription. Please upgrade your
            account to continue.
          </p>

          <div className="space-y-3">
            <Link
              to="/payment"
              className="w-full inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Upgrade Now
            </Link>

            <Link
              to="/"
              className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Higher-order component version for class components or advanced usage
export function withPaymentGate<P extends object>(
  Component: React.ComponentType<P>,
  options: { requireActive?: boolean } = {}
) {
  return function PaymentGatedComponent(props: P) {
    return (
      <PaymentGate requireActive={options.requireActive}>
        <Component {...props} />
      </PaymentGate>
    );
  };
}
