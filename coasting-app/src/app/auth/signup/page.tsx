import { Metadata } from "next";
import { Globe } from "@geist-ui/icons";

export const metadata: Metadata = {
  title: "Sign Up",
};

const RegisterPage = () => {
  return (
    <main className="flex h-screen items-center justify-center p-5">
      <div className="flex h-full max-h-[40rem] w-full max-w-[64rem] overflow-hidden rounded-xl bg-card shadow-xl">
        <div className="flex w-full space-y-10 overflow-y-auto p-10 font-medium text-secondary-foreground md:w-1/2">
          Login form
        </div>
        <div className="hidden w-1/2 bg-[#111] p-10 font-medium md:flex md:justify-end">
          <div className="flex h-6 space-x-2">
            <div className="flex items-center justify-center">COASTING</div>
            <div className="flex items-center justify-center">
              <Globe size={16} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default RegisterPage;
