'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateBioAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Wand2, Clipboard, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const initialState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-primary hover:bg-primary/90">
      {pending ? (
        <>
          <Wand2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Professional Bio
        </>
      )}
    </Button>
  );
}

export default function BioGeneratorClientPage() {
  const [state, formAction] = useFormState(generateBioAction, initialState);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    if (state.bio) {
      navigator.clipboard.writeText(state.bio);
      setCopied(true);
      toast({
        title: "Copied to clipboard!",
        description: "The generated bio is now ready to be pasted.",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => {
    if (state.error) {
        toast({
            variant: "destructive",
            title: "Error",
            description: state.error,
        });
    }
  }, [state.error, toast])

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <Card>
        <CardHeader>
          <CardTitle>Generate Your "About Me" Summary</CardTitle>
          <CardDescription>
            Paste your resume/CV content below. The AI will generate a professional-sounding summary statement, avoiding first-person references like "I" or "me."
          </CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="resumeContent">Your Resume/CV Content</Label>
              <Textarea
                id="resumeContent"
                name="resumeContent"
                placeholder="Paste your achievements, skills, and experience here..."
                rows={10}
                className="resize-y"
                required
              />
              {state.fieldErrors?.resumeContent && (
                  <p className="text-sm text-destructive">{state.fieldErrors.resumeContent[0]}</p>
              )}
            </div>
            <SubmitButton />
          </CardContent>
        </form>
        <CardFooter className="flex flex-col items-start gap-4 border-t pt-6">
            <h3 className="font-semibold text-foreground">Generated Bio:</h3>
            <div className="w-full min-h-[120px] rounded-md border bg-muted/50 p-4 relative">
                {useFormStatus().pending ? (
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                ) : state.bio ? (
                    <>
                        <p className="text-muted-foreground">{state.bio}</p>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2 h-7 w-7 text-muted-foreground"
                            onClick={handleCopy}
                        >
                            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Clipboard className="h-4 w-4" />}
                            <span className="sr-only">Copy</span>
                        </Button>
                    </>
                ) : (
                    <p className="text-center text-muted-foreground/70 pt-8">Your generated bio will appear here.</p>
                )}
            </div>
        </CardFooter>
      </Card>
    </div>
  );
}
