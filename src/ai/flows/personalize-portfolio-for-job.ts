'use server';

/**
 * @fileOverview A Genkit flow for personalizing a portfolio based on a job posting.
 *
 * - personalizePortfolioForJob - A function that personalizes the portfolio based on the job posting.
 * - PersonalizePortfolioForJobInput - The input type for the personalizePortfolioForJob function.
 * - PersonalizePortfolioForJobOutput - The return type for the personalizePortfolioForJob function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizePortfolioForJobInputSchema = z.object({
  jobPostingUrl: z.string().describe('The URL of the job posting.'),
  currentSkills: z.string().describe('The current skills listed in the portfolio.'),
  projectDescriptions: z.string().describe('The current project descriptions in the portfolio.'),
  jobBoardName: z.string().describe('The name of the job board (e.g., LinkedIn).'),
});
export type PersonalizePortfolioForJobInput = z.infer<typeof PersonalizePortfolioForJobInputSchema>;

const PersonalizePortfolioForJobOutputSchema = z.object({
  suggestedSkillsModifications: z.string().describe('Suggested modifications to the skills section.'),
  suggestedProjectDescriptionModifications: z
    .string()
    .describe('Suggested modifications to the project descriptions.'),
});
export type PersonalizePortfolioForJobOutput = z.infer<typeof PersonalizePortfolioForJobOutputSchema>;

export async function personalizePortfolioForJob(
  input: PersonalizePortfolioForJobInput
): Promise<PersonalizePortfolioForJobOutput> {
  return personalizePortfolioForJobFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizePortfolioForJobPrompt',
  input: {schema: PersonalizePortfolioForJobInputSchema},
  output: {schema: PersonalizePortfolioForJobOutputSchema},
  prompt: `You are an expert portfolio optimizer. Your goal is to tailor a software developer's portfolio to better match the requirements of a job posting.

  Job Board: {{{jobBoardName}}}
  Job Posting URL: {{{jobPostingUrl}}}
  Current Skills: {{{currentSkills}}}
  Project Descriptions: {{{projectDescriptions}}}

  Based on the job posting, suggest modifications to the skills and project descriptions to increase the chances of getting noticed. Focus on highlighting the most relevant skills and experiences.

  Skills Modifications: Give a short list of concrete things the user can do to better match their listed skills to the job posting.  If the current skills are already a good match, say so.
  Project Description Modifications:  Give a short list of concrete things the user can do to better match their project descriptions to the job posting. If the current project descriptions are already a good match, say so.

  Follow the schema descriptions for output formatting.  Do not deviate from the descriptions.`,
});

const personalizePortfolioForJobFlow = ai.defineFlow(
  {
    name: 'personalizePortfolioForJobFlow',
    inputSchema: PersonalizePortfolioForJobInputSchema,
    outputSchema: PersonalizePortfolioForJobOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
