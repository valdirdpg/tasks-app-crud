import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

export default function Login() {
  const handleRegister = async (_: string, formData: FormData) => {
    "use server";

  };
  return (
    <div className="grid gap-y-4 px-14 py-16 min-w-150 bg-amber-50 rounded-lg shadow-mx">
      <h1 className="text-4xl text-center font-bold">Login</h1>


    </div>
  );
}
