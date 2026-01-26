"use server";
import { personalizePortfolioForJob } from "@/ai/flows/personalize-portfolio-for-job";
import { z } from "zod";

const PersonalizationSchema = z.object({
  jobPostingUrl: z.string().url("Please enter a valid URL."),
  currentSkills: z.string().min(10, "Please describe your skills."),
  projectDescriptions: z.string().min(10, "Please describe your projects."),
  jobBoardName: z.string().min(2, "Please enter a job board name."),
});

export async function handlePersonalization(prevState: any, formData: FormData) {
  try {
    const validatedFields = PersonalizationSchema.safeParse({
      jobPostingUrl: formData.get("jobPostingUrl"),
      currentSkills: formData.get("currentSkills"),
      projectDescriptions: formData.get("projectDescriptions"),
      jobBoardName: formData.get("jobBoardName"),
    });

    if (!validatedFields.success) {
      return {
        message: "Validation failed",
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
    
    const result = await personalizePortfolioForJob(validatedFields.data);

    return {
      message: "Success",
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "An unexpected error occurred. Please try again.",
      errors: null,
      data: null,
    };
  }
}
