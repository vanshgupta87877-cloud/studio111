import RecoveryForm from '@/components/recovery-form';

export default function RecoverLicensePage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight">License Key Recovery</h1>
        <p className="mt-2 text-muted-foreground">
          Misplaced your key? No problem. Use our AI-powered recovery tool to find it.
        </p>
      </div>
      <RecoveryForm />
    </div>
  );
}
