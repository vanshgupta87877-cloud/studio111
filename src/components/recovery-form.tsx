'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { recoverLicenseAction } from '@/actions/recovery';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Copy, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  licenseKey: null,
  recoveryStatus: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Searching...' : 'Recover Key'}
    </Button>
  );
}

export default function RecoveryForm() {
  const [state, formAction] = useFormState(recoverLicenseAction, initialState);
  const { toast } = useToast();
  
  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    toast({
      title: "Copied!",
      description: "License key copied to clipboard.",
    });
  };

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle>Recovery Details</CardTitle>
          <CardDescription>Enter the email and product name used for purchase.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userEmail">Email Address</Label>
            <Input id="userEmail" name="userEmail" type="email" placeholder="you@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="productName">Product Name</Label>
            <Input id="productName" name="productName" type="text" placeholder="e.g., Quantum-Flux Proxy Server" required />
          </div>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
          <SubmitButton />
          
          {state?.recoveryStatus === 'success' && state.licenseKey && (
            <Alert className="bg-green-500/10 border-green-500/50 text-foreground">
              <Terminal className="h-4 w-4 !text-primary" />
              <AlertTitle className="text-primary">License Key Found!</AlertTitle>
              <AlertDescription className="flex items-center justify-between">
                <code className="font-mono">{state.licenseKey}</code>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(state.licenseKey!)}>
                  <Copy className="h-4 w-4" />
                  <span className="sr-only">Copy key</span>
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {state?.recoveryStatus === 'not_found' && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Not Found</AlertTitle>
              <AlertDescription>We couldn't find a license key matching your details. Please check your input and try again.</AlertDescription>
            </Alert>
          )}

          {state?.error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>An Error Occurred</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
