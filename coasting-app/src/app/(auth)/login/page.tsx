import { Metadata } from 'next';
import LoginForm from './LoginForm';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe } from '@geist-ui/icons';

export const metadata: Metadata = {
  title: 'Login',
};

export default function Page() {
  return (
    <main className="flex h-screen items-center justify-center bg-secondary p-5">
      <div className="flex h-full max-h-[40rem] w-full max-w-[64rem] overflow-hidden rounded-xl bg-card shadow-xl">
        <div className="w-full flex-col space-y-10 overflow-y-auto p-10 font-medium text-secondary-foreground md:w-1/2">
          <div className="w-full space-y-1 text-center">
            <h1 className="text-3xl font-bold">Login</h1>
          </div>
          <div className="items-center justify-center space-y-5">
            <LoginForm />
            <div className="flex items-center justify-center">
              <Link href="/signup" passHref className="">
                <Button
                  variant="link"
                  size="sm"
                  className="justify-center text-center"
                >
                  Don&apos;t have an account?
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
}
