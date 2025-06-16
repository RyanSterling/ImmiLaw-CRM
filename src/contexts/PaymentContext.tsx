import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";
import { useAuth } from "~/hooks/useAuth";
import { supabase } from "~/lib/supabase";

interface PaymentStatus {
  hasPaid: boolean;
  subscriptionStatus: "active" | "inactive" | "canceled" | null;
  lastPaymentDate: string | null;
  loading: boolean;
}

interface PaymentContextType extends PaymentStatus {
  refreshPaymentStatus: () => Promise<void>;
  markAsPaid: (paymentData?: PaymentData) => Promise<void>;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

interface PaymentProviderProps {
  children: ReactNode;
}

interface PaymentData {
  amount?: number;
  paymentMethodId?: string;
  [key: string]: unknown;
}

export function PaymentProvider({ children }: PaymentProviderProps) {
  const { user } = useAuth();
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>({
    hasPaid: false,
    subscriptionStatus: null,
    lastPaymentDate: null,
    loading: true,
  });

  const refreshPaymentStatus = useCallback(async () => {
    if (!user) {
      setPaymentStatus({
        hasPaid: false,
        subscriptionStatus: null,
        lastPaymentDate: null,
        loading: false,
      });
      return;
    }

    try {
      setPaymentStatus((prev) => ({ ...prev, loading: true }));

      const { data, error } = await supabase
        .from("user_payments")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== "PGRST116") {
        console.error("Error fetching payment status:", error);
        setPaymentStatus((prev) => ({ ...prev, loading: false }));
        return;
      }

      const hasPaid = !!data;
      const subscriptionStatus = data?.subscription_status || null;
      const lastPaymentDate = data?.created_at || null;

      setPaymentStatus({
        hasPaid,
        subscriptionStatus,
        lastPaymentDate,
        loading: false,
      });
    } catch (error) {
      console.error("Error in refreshPaymentStatus:", error);
      setPaymentStatus((prev) => ({ ...prev, loading: false }));
    }
  }, [user]);

  const markAsPaid = async (paymentData?: PaymentData) => {
    if (!user) return;

    try {
      const { error } = await supabase.from("user_payments").insert({
        user_id: user.id,
        subscription_status: "active",
        payment_amount: paymentData?.amount || 2999,
        stripe_payment_id: paymentData?.paymentMethodId || null,
        metadata: paymentData || {},
      });

      if (error) {
        console.error("Error marking as paid:", error);
        return;
      }

      await refreshPaymentStatus();
    } catch (error) {
      console.error("Error in markAsPaid:", error);
    }
  };

  useEffect(() => {
    refreshPaymentStatus();
  }, [user, refreshPaymentStatus]);

  const value: PaymentContextType = {
    ...paymentStatus,
    refreshPaymentStatus,
    markAsPaid,
  };

  return (
    <PaymentContext.Provider value={value}>{children}</PaymentContext.Provider>
  );
}

export function usePayment() {
  const context = useContext(PaymentContext);
  if (context === undefined) {
    throw new Error("usePayment must be used within a PaymentProvider");
  }
  return context;
}
