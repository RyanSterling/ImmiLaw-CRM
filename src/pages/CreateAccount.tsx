import { AuthForm } from "~/components/AuthForm";

const CreateAccount = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <AuthForm mode="signup" />
    </div>
  );
};

export default CreateAccount;
