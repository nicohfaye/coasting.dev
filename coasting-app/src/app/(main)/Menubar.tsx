import { Button } from '@/components/ui/button';
import { Bell, Bookmark, Home, Mail } from 'lucide-react';
import Link from 'next/link';

interface MenuBarProps {
  className?: string;
}

const MenuBar = ({ className }: MenuBarProps) => {
  return (
    <div className={className}>
      <Button
        variant="ghost"
        title="Home"
        className="flex items-center justify-start gap-3"
        asChild
      >
        <Link href="/">
          <Home className="size-5" />
          <span className="hidden lg:inline">Home</span>
        </Link>
      </Button>
      <Button
        variant="ghost"
        title="Notifications"
        className="flex items-center justify-start gap-3"
        asChild
      >
        <Link href="/notifications">
          <Bell className="size-5" />
          <span className="hidden lg:inline">Notifications</span>
        </Link>
      </Button>
      <Button
        variant="ghost"
        title="Messages"
        className="flex items-center justify-start gap-3"
        asChild
      >
        <Link href="/messages">
          <Mail className="size-5" />
          <span className="hidden lg:inline">Messages</span>
        </Link>
      </Button>
      <Button
        variant="ghost"
        title="Bookmarks"
        className="flex items-center justify-start gap-3"
        asChild
      >
        <Link href="/bookmarks">
          <Bookmark className="size-5" />
          <span className="hidden lg:inline">Bookmarks</span>
        </Link>
      </Button>
    </div>
  );
};

export default MenuBar;
