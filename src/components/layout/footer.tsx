import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse items-center justify-between gap-y-8 py-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Fresh Basket. All rights reserved.
            </p>
          </div>
          <div className="flex items-center justify-center sm:justify-end">
            <nav className="flex gap-x-6 text-sm text-muted-foreground">
              <Link href="#" className="transition-colors hover:text-foreground">About</Link>
              <Link href="#" className="transition-colors hover:text-foreground">Contact</Link>
              <Link href="#" className="transition-colors hover:text-foreground">Privacy Policy</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
