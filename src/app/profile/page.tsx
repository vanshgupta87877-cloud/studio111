'use client';

import { useState } from 'react';
import { useUser, useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User as UserIcon, Loader2, ShieldCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { submitComplaint } from '@/ai/flows/submit-complaint-flow';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [complaint, setComplaint] = useState('');
  const [adsenseCode, setAdsenseCode] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingAdsense, setIsSavingAdsense] = useState(false);
  
  const isAdmin = user?.email === 'vanshgupta87877@gmail.com';

  if (isUserLoading) {
    return <div className="flex justify-center items-center h-full"><Loader2 className="animate-spin h-8 w-8" /></div>;
  }

  if (!user) {
    router.push('/sign-up');
    return null;
  }

  const handleNameUpdate = async () => {
    // In a real app, you would update the user profile in Firebase Auth and/or Firestore.
    // For this example, we'll just show a toast.
    setIsUpdating(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    toast({
      title: 'Profile Updated',
      description: `Your display name has been changed to ${displayName}.`,
    });
    setIsUpdating(false);
  };
  
  const handleComplaintSubmit = async () => {
    if (!complaint.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Complaint cannot be empty.',
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await submitComplaint({
        userEmail: user.email!,
        userName: user.displayName!,
        complaint: complaint,
      });

      if (result.status === 'success') {
        toast({
          title: 'Complaint Submitted',
          description: "Thank you for your feedback. We'll get back to you shortly.",
        });
        setComplaint('');
      } else {
        throw new Error(result.message || 'An unknown error occurred.');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to submit complaint.';
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAdsenseSave = async () => {
    setIsSavingAdsense(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    toast({
      title: 'AdSense Code Saved',
      description: 'Your AdSense code snippet has been updated.',
    });
    setIsSavingAdsense(false);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Your Profile</h1>
        <p className="text-muted-foreground mt-2">Manage your account settings and submit feedback.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>Update your display name.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback>
                <UserIcon className="h-10 w-10" />
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="space-y-2">
            <label htmlFor="displayName" className="font-medium">Display Name</label>
            <div className="flex gap-2">
              <Input 
                id="displayName" 
                value={displayName} 
                onChange={(e) => setDisplayName(e.target.value)} 
                placeholder="Your Name"
              />
              <Button onClick={handleNameUpdate} disabled={isUpdating}>
                {isUpdating ? <Loader2 className="animate-spin" /> : 'Save'}
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="font-medium">Email</label>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </CardContent>
      </Card>
      
      {isAdmin && (
        <Card className="border-primary/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-primary h-6 w-6" />
              <CardTitle>Admin Panel</CardTitle>
            </div>
            <CardDescription>Enter your AdSense code snippet here.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Textarea
                value={adsenseCode}
                onChange={(e) => setAdsenseCode(e.target.value)}
                placeholder="<script async src=...></script>"
                rows={5}
              />
              <Button onClick={handleAdsenseSave} disabled={isSavingAdsense} className="w-full">
                {isSavingAdsense ? <Loader2 className="animate-spin" /> : 'Save AdSense Code'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Complaint Box</CardTitle>
          <CardDescription>Facing an issue? Let us know.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              value={complaint}
              onChange={(e) => setComplaint(e.target.value)}
              placeholder="Please describe the problem you are facing in detail..."
              rows={5}
            />
            <Button onClick={handleComplaintSubmit} disabled={isSubmitting} className="w-full">
              {isSubmitting ? <Loader2 className="animate-spin" /> : 'Submit Complaint'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
