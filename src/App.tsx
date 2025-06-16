import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import { useAuth } from "~/hooks/useAuth";
import { PaymentProvider } from "~/contexts/PaymentContext";
import { PaymentGate } from "~/components/PaymentGate";
import Home from "~/pages/Home";
import CreateAccount from "~/pages/CreateAccount";
import Login from "~/pages/Login";
import Payment from "~/pages/Payment";
import Premium from "~/pages/Premium";

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <PaymentProvider>
        <div className="min-h-screen bg-gray-50">
          <nav className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <h1 className="text-xl font-semibold">My App</h1>
                </div>
                <div className="flex items-center space-x-4">
                  {user && (
                    <>
                      <a href="/" className="text-gray-700 hover:text-gray-900">
                        Home
                      </a>
                      <a
                        href="/premium"
                        className="text-gray-700 hover:text-gray-900"
                      >
                        Premium
                      </a>
                      <a
                        href="/payment"
                        className="text-gray-700 hover:text-gray-900"
                      >
                        Payment
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>
          </nav>

          <Routes>
            <Route
              path="/"
              element={user ? <Home /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/create-account"
              element={!user ? <CreateAccount /> : <Navigate to="/" replace />}
            />
            <Route
              path="/login"
              element={!user ? <Login /> : <Navigate to="/" replace />}
            />
            <Route
              path="/payment"
              element={user ? <Payment /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/premium"
              element={
                user ? (
                  <PaymentGate>
                    <Premium />
                  </PaymentGate>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />
          </Routes>
        </div>
      </PaymentProvider>
    </Router>
  );
}

export default App;
