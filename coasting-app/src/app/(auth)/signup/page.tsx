import { Metadata } from 'next';
import { Globe } from '@geist-ui/icons';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import SignUpForm from './SignUpForm';

export const metadata: Metadata = {
  title: 'Sign Up',
};

const RegisterPage = () => {
  return (
    <main className="flex h-screen items-center justify-center bg-secondary p-5">
      <div className="flex h-full max-h-[40rem] w-full max-w-[64rem] overflow-hidden rounded-xl bg-card shadow-xl">
        <div className="w-full flex-col space-y-10 overflow-y-auto p-10 font-medium text-secondary-foreground md:w-1/2">
          <div className="w-full space-y-1 text-center">
            <h1 className="text-3xl font-bold">Sign Up</h1>
            <p className="text-muted-foreground">
              Welcome to my <span>world</span>
            </p>
          </div>
          <div className="items-center justify-center space-y-5">
            <SignUpForm />
            <div className="flex items-center justify-center">
              <Link href="/login" passHref className="">
                <Button
                  variant="link"
                  size="sm"
                  className="justify-center text-center"
                >
                  Already signed up?
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="hidden w-1/2 bg-primary p-10 font-medium md:flex md:justify-end">
          <div className="flex h-6 space-x-1 text-primary-foreground">
            <div className="flex items-center justify-center">COASTING</div>
            <div className="flex items-center justify-center">
              <Globe size={16} className="items-center justify-center" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default RegisterPage;
