'use server';

import { licenseKeyRecovery } from '@/ai/flows/license-key-recovery';
import { z } from 'zod';

const FormSchema = z.object({
  userEmail: z.string().email('Please enter a valid email.'),
  productName: z.string().min(1, 'Product name is required.'),
});

type State = {
  licenseKey: string | null;
  recoveryStatus: string | null;
  error: string | null;
};

export async function recoverLicenseAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    userEmail: formData.get('userEmail'),
    productName: formData.get('productName'),
  });

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    return {
      licenseKey: null,
      recoveryStatus: null,
      error: errors.userEmail?.[0] || errors.productName?.[0] || "Invalid input.",
    };
  }

  try {
    const result = await licenseKeyRecovery(validatedFields.data);
    
    if (result.recoveryStatus === 'success' && result.licenseKey) {
      return {
        licenseKey: result.licenseKey,
        recoveryStatus: 'success',
        error: null,
      };
    } else {
      return {
        licenseKey: null,
        recoveryStatus: 'not_found',
        error: null,
      };
    }
  } catch (e) {
    const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
    return {
      licenseKey: null,
      recoveryStatus: 'error',
      error: errorMessage,
    };
  }
}
