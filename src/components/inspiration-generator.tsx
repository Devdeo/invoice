
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Sparkles } from 'lucide-react';

import { generateDesignInspiration } from '@/ai/flows/generate-design-inspiration';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please enter a more detailed prompt (at least 10 characters).'),
});

type FormValues = z.infer<typeof formSchema>;

export default function InspirationGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await generateDesignInspiration(data);
      setResult(response.imageUri);
    } catch (e) {
      setError('An error occurred while generating the image. Please try again.');
      console.error(e);
    }
    setIsLoading(false);
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <Sparkles className="h-6 w-6 text-accent" />
          Generate Design Inspiration
        </CardTitle>
        <CardDescription>
          Leverage AI to generate unique visual design inspiration based on your prompt. Describe the style, subject, and mood you're aiming for.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Design Prompt</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., A minimalist logo for a coffee shop, with a clean and modern aesthetic, using earthy tones."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Generating...' : 'Generate Inspiration'}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {(isLoading || result || error) && (
        <>
          <CardContent>
            <div className="mt-4 rounded-lg border bg-secondary/50 p-4">
              <h3 className="font-headline text-lg font-semibold mb-2">Generated Image</h3>
              {isLoading && (
                <div className="aspect-video w-full">
                  <Skeleton className="h-full w-full rounded-md" />
                </div>
              )}
              {error && <p className="text-destructive">{error}</p>}
              {result && (
                <div className="relative aspect-video w-full overflow-hidden rounded-md">
                  <Image src={result} alt="Generated design inspiration" fill className="object-contain" />
                </div>
              )}
            </div>
          </CardContent>
        </>
      )}
    </Card>
  );
}
