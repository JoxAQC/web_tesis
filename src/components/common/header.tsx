import Link from 'next/link';
import { BarChart3 } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <BarChart3 className="h-6 w-6 text-primary" />
          <span className="text-lg">Review Insights</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
