import Link from 'next/link';
import {
  Home,
  LayoutGrid,
  Menu,
  Settings,
  ShoppingCart,
  LogIn,
  Package
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from '@/components/ui/sheet';
import { Logo } from '@/components/logo';
import { Separator } from '@/components/ui/separator';
import { AgentToggle } from '@/components/agent-toggle';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/products', label: 'Products', icon: Package },
  { href: '/categories', label: 'Categories', icon: LayoutGrid },
  { href: '/cart', label: 'Cart', icon: ShoppingCart },
  { href: '/settings', label: 'Settings', icon: Settings },
  { href: '/login', label: 'Login', icon: LogIn },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <div className="mr-6 flex items-center">
            <Link href="/" className="mr-6 flex items-center space-x-2">
                <Logo />
            </Link>
            <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
                <Link
                    href="/"
                    className="transition-colors hover:text-foreground/80 text-foreground"
                >
                    Home
                </Link>
                <Link
                    href="/products"
                    className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                    Products
                </Link>
                <Link
                    href="/categories"
                    className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                    Categories
                </Link>
            </nav>
        </div>

        <div className="flex items-center gap-4">
            <AgentToggle />
            <nav className="hidden md:flex items-center gap-2">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/cart">
                        <ShoppingCart className="h-5 w-5" />
                        <span className="sr-only">Cart</span>
                    </Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/settings">
                        <Settings className="h-5 w-5" />
                        <span className="sr-only">Settings</span>
                    </Link>
                </Button>
                 <Button variant="ghost" size="icon" asChild>
                    <Link href="/login">
                        <LogIn className="h-5 w-5" />
                        <span className="sr-only">Login</span>
                    </Link>
                </Button>
            </nav>
           <div className="md:hidden">
             <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle Menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] p-4">
                    <div className="mb-8">
                      <SheetClose asChild>
                        <Link href="/" className="flex items-center space-x-2">
                          <Logo />
                        </Link>
                      </SheetClose>
                    </div>
                    <Separator className="my-4" />
                    <nav className="flex flex-col gap-4">
                    {navLinks.map(({ href, label, icon: Icon }) => (
                        <SheetClose asChild key={href}>
                          <Link
                              href={href}
                              className="flex items-center gap-3 rounded-md p-3 text-lg font-medium text-foreground/70 transition-colors hover:bg-accent hover:text-accent-foreground"
                          >
                              <Icon className="h-5 w-5" />
                              {label}
                          </Link>
                        </SheetClose>
                    ))}
                    </nav>
                </SheetContent>
            </Sheet>
           </div>
        </div>
      </div>
    </header>
  );
}
