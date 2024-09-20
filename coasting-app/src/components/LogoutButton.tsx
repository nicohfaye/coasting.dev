'use client';

import { logout } from '@/app/(auth)/actions';
import { Button } from '@/components/ui/button';
import { useQueryClient } from '@tanstack/react-query';

interface LogoutButtonProps {
  children?: React.ReactNode;
}

const LogoutButton = ({ children }: LogoutButtonProps) => {
  const queryClient = useQueryClient();
  const onClick = () => {
    queryClient.clear();
    logout();
  };
  return (
    <span onClick={onClick} className="cursor-pointer">
      {children}
    </span>
  );
};

export default LogoutButton;
