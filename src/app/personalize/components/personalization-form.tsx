"use client";

import { useFormState, useFormStatus } from "react-dom";
import { handlePersonalization } from "../actions";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Wand2 } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  message: "",
  errors: null,
  data: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Personalizing...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Suggestions
        </>
      )}
    </Button>
  );
}

export function PersonalizationForm() {
  const [state, formAction] = useFormState(handlePersonalization, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message && state.message !== "Success" && state.message !== "Validation failed") {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6 md:p-8">
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="jobBoardName">Job Board Name (e.g., LinkedIn)</Label>
              <Input id="jobBoardName" name="jobBoardName" placeholder="LinkedIn" required />
              {state.errors?.jobBoardName && <p className="text-sm text-destructive">{state.errors.jobBoardName[0]}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobPostingUrl">Job Posting URL</Label>
              <Input id="jobPostingUrl" name="jobPostingUrl" placeholder="https://www.linkedin.com/jobs/view/..." type="url" required />
              {state.errors?.jobPostingUrl && <p className="text-sm text-destructive">{state.errors.jobPostingUrl[0]}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentSkills">Your Current Skills</Label>
              <Textarea id="currentSkills" name="currentSkills" placeholder="List your skills, e.g., JavaScript, React, Node.js, AWS..." rows={5} required />
              {state.errors?.currentSkills && <p className="text-sm text-destructive">{state.errors.currentSkills[0]}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectDescriptions">Your Project Descriptions</Label>
              <Textarea id="projectDescriptions" name="projectDescriptions" placeholder="Describe one or two of your key projects." rows={5} required />
               {state.errors?.projectDescriptions && <p className="text-sm text-destructive">{state.errors.projectDescriptions[0]}</p>}
            </div>
            
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {state.data && (
        <div className="space-y-8">
           <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-primary" />
                  Suggested Skills Modifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-invert max-w-none text-muted-foreground">
                   <p>{state.data.suggestedSkillsModifications}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-primary" />
                  Suggested Project Description Modifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-invert max-w-none text-muted-foreground">
                  <p>{state.data.suggestedProjectDescriptionModifications}</p>
                </div>
              </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
