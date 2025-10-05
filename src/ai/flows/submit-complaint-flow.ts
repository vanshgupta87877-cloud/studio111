'use server';
/**
 * @fileOverview A flow for submitting user complaints.
 *
 * - submitComplaint - A function to handle the complaint submission process.
 * - ComplaintInput - The input type for the submitComplaint function.
 * - ComplaintOutput - The return type for the submitComplaint function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ComplaintInputSchema = z.object({
  userEmail: z.string().email().describe('The email of the user submitting the complaint.'),
  userName: z.string().describe('The name of the user.'),
  complaint: z.string().min(10).describe('The detailed complaint from the user.'),
});
export type ComplaintInput = z.infer<typeof ComplaintInputSchema>;

const ComplaintOutputSchema = z.object({
  status: z.enum(['success', 'error']).describe('The status of the submission.'),
  message: z.string().describe('A confirmation or error message.'),
  complaintId: z.string().optional().describe('A unique ID for the submitted complaint.'),
});
export type ComplaintOutput = z.infer<typeof ComplaintOutputSchema>;

export async function submitComplaint(input: ComplaintInput): Promise<ComplaintOutput> {
  return submitComplaintFlow(input);
}

const submitComplaintFlow = ai.defineFlow(
  {
    name: 'submitComplaintFlow',
    inputSchema: ComplaintInputSchema,
    outputSchema: ComplaintOutputSchema,
  },
  async (input) => {
    console.log(`Received complaint from ${input.userName} (${input.userEmail})`);
    console.log(`Complaint: ${input.complaint}`);

    // In a real application, you would integrate with an email service (e.g., SendGrid, Mailgun)
    // or a ticketing system (e.g., Zendesk, Jira) to forward the complaint.
    // This is where you would call your email sending service.
    // Example:
    // await emailService.send({ 
    //   to: 'vanshgupta87877@gmail.com', 
    //   subject: `New Complaint from ${input.userName}`, 
    //   body: `User Email: ${input.userEmail}\n\nComplaint:\n${input.complaint}`
    // });

    const complaintId = `complaint-${Date.now()}`;

    // For now, we just log it and return a success message.
    return {
      status: 'success',
      message: 'Your complaint has been received and will be reviewed shortly.',
      complaintId: complaintId,
    };
  }
);
