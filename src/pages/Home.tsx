import { Link } from "react-router";
import { useAuth } from "~/hooks/useAuth";
import { usePayment } from "~/contexts/PaymentContext";

const Home = () => {
  const { user, signOut } = useAuth();
  const { hasPaid, subscriptionStatus } = usePayment();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Welcome to Your App
        </h1>

        {user ? (
          <div className="space-y-6">
            <p className="text-lg text-gray-600">Hello, {user.email}!</p>

            <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
              <h2 className="text-xl font-semibold mb-4">
                Your Account Status
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subscription:</span>
                  <span
                    className={`font-medium ${
                      hasPaid && subscriptionStatus === "active"
                        ? "text-green-600"
                        : "text-gray-500"
                    }`}
                  >
                    {hasPaid && subscriptionStatus === "active"
                      ? "Premium"
                      : "Free"}
                  </span>
                </div>

                {hasPaid && subscriptionStatus === "active" ? (
                  <div className="pt-4">
                    <Link
                      to="/premium"
                      className="w-full inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                    >
                      Access Premium Features
                    </Link>
                  </div>
                ) : (
                  <div className="pt-4">
                    <Link
                      to="/payment"
                      className="w-full inline-flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Upgrade to Premium
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <p className="text-lg text-gray-600">
            Please sign in to access your account.
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;
