'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

type LoginModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
};

export function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold tracking-tight text-center font-headline">
            Please sign in
          </DialogTitle>
          <DialogDescription className="text-center">
            You need to be logged in to continue.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <Input id="email" name="email" type="email" required placeholder="you@example.com"/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Button onClick={onLoginSuccess} className="w-full">
            Sign In
          </Button>
          <Button variant="outline" className="w-full">
            Sign Up
          </Button>
        </div>
        <p className="text-xs text-center text-muted-foreground">
          By signing in, you agree to our{' '}
          <Link href="#" className="underline">
            Terms of Service
          </Link>
          .
        </p>
      </DialogContent>
    </Dialog>
  );
}
