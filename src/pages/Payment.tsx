import { useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "~/lib/stripe";
import { PaymentForm } from "~/components/PaymentForm";

const Payment = () => {
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handlePaymentSuccess = () => {
    setPaymentStatus("success");
  };

  const handlePaymentError = (error: string) => {
    setPaymentStatus("error");
    setErrorMessage(error);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">Payment Page</h1>

        {paymentStatus === "success" ? (
          <div className="text-center">
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              Payment successful! Thank you for your purchase.
            </div>
          </div>
        ) : paymentStatus === "error" ? (
          <div className="text-center">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              Payment failed: {errorMessage}
            </div>
            <button
              onClick={() => setPaymentStatus("idle")}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        ) : (
          <Elements stripe={stripePromise}>
            <PaymentForm
              amount={2999}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
            />
          </Elements>
        )}
      </div>
    </div>
  );
};

export default Payment;
