'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/auth-provider';
import { useRouter } from 'next/navigation';
import { FcGoogle } from 'react-icons/fc';

export default function SignUpPage() {
  const { signInWithGoogle, user } = useAuth();
  const router = useRouter();

  if (user) {
    router.push('/dashboard');
    return null;
  }

  const handleSignUp = async () => {
    try {
      await signInWithGoogle();
      // The user will be redirected to the dashboard from the auth provider
    } catch (error) {
      console.error('Sign up failed', error);
      // Optionally, show an error to the user
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-20rem)]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Create an Account</CardTitle>
          <CardDescription>
            Join ProxyStore to get access to the best proxy files.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleSignUp} className="w-full" size="lg">
            <FcGoogle className="mr-2 h-5 w-5" />
            Sign Up with Google
          </Button>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            By signing up, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
