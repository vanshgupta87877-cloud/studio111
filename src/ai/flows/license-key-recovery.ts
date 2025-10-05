'use server';

/**
 * @fileOverview Flow for recovering a lost license key.
 *
 * - licenseKeyRecovery - A function that initiates the license key recovery process.
 * - LicenseKeyRecoveryInput - The input type for the licenseKeyRecovery function.
 * - LicenseKeyRecoveryOutput - The return type for the licenseKeyRecovery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LicenseKeyRecoveryInputSchema = z.object({
  userEmail: z
    .string()
    .email()
    .describe('The email address used during the purchase.'),
  productName: z
    .string()
    .describe('The name of the product for which the license key is needed.'),
});
export type LicenseKeyRecoveryInput = z.infer<typeof LicenseKeyRecoveryInputSchema>;

const LicenseKeyRecoveryOutputSchema = z.object({
  licenseKey: z
    .string()
    .optional()
    .describe('The recovered license key, if found.'),
  recoveryStatus: z
    .string()
    .describe('The status of the license key recovery process.'),
});
export type LicenseKeyRecoveryOutput = z.infer<typeof LicenseKeyRecoveryOutputSchema>;

export async function licenseKeyRecovery(input: LicenseKeyRecoveryInput): Promise<LicenseKeyRecoveryOutput> {
  return licenseKeyRecoveryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'licenseKeyRecoveryPrompt',
  input: {schema: LicenseKeyRecoveryInputSchema},
  output: {schema: LicenseKeyRecoveryOutputSchema},
  prompt: `You are a customer support agent specializing in license key recovery.

  A user has lost their license key for a product they purchased. Use the information provided to locate the license key in the database and provide it to the user. If the key is found, set the recoveryStatus to \"success\". If you cannot locate the license key set the recoveryStatus to \"not_found\". If there are other errors, return \"error\".

  Email: {{{userEmail}}}
  Product Name: {{{productName}}}

  If the key is found, the license key should be provided in the licenseKey output field.
  Recovery Status: {{recoveryStatus}}
  License Key: {{licenseKey}}`,
});

const licenseKeyRecoveryFlow = ai.defineFlow(
  {
    name: 'licenseKeyRecoveryFlow',
    inputSchema: LicenseKeyRecoveryInputSchema,
    outputSchema: LicenseKeyRecoveryOutputSchema,
  },
  async input => {
    // TODO: Implement the logic to fetch the license key from the database
    // based on the provided email and product name.
    // For now, return a mock response.
    // In the actual implementation, replace this with the database lookup logic.

    const mockLicenseKey = 'MOCK-LICENSE-KEY-12345';
    let recoveryStatus = 'success';

    if (input.productName === 'NonExistentProduct') {
      recoveryStatus = 'not_found';
    }

    const {output} = await prompt({
      ...input,
      licenseKey: mockLicenseKey,
      recoveryStatus: recoveryStatus,
    });
    return output!;
  }
);
