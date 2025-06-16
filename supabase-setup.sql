-- Create user_payments table to track payment status
CREATE TABLE IF NOT EXISTS user_payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  subscription_status TEXT CHECK (subscription_status IN ('active', 'inactive', 'canceled')) DEFAULT 'active',
  payment_amount INTEGER NOT NULL,
  stripe_payment_id TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS user_payments_user_id_idx ON user_payments(user_id);
CREATE INDEX IF NOT EXISTS user_payments_created_at_idx ON user_payments(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE user_payments ENABLE ROW LEVEL SECURITY;

-- Create policy to allow users to see only their own payments
CREATE POLICY "Users can view own payments" ON user_payments
  FOR SELECT USING (auth.uid() = user_id);

-- Create policy to allow users to insert their own payments
CREATE POLICY "Users can insert own payments" ON user_payments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create policy to allow users to update their own payments
CREATE POLICY "Users can update own payments" ON user_payments
  FOR UPDATE USING (auth.uid() = user_id);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_user_payments_updated_at 
  BEFORE UPDATE ON user_payments 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();