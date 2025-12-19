
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Type } from 'lucide-react';

import { recommendTypographyPairing, RecommendTypographyPairingOutput } from '@/ai/flows/recommend-typography-pairing';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  projectStyle: z.string().min(3, 'Please describe the style.'),
  projectPurpose: z.string().min(3, 'Please describe the purpose.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function TypographyPairer() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RecommendTypographyPairingOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectStyle: '',
      projectPurpose: '',
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await recommendTypographyPairing(data);
      setResult(response);
    } catch (e) {
      setError('An error occurred while recommending fonts. Please try again.');
      console.error(e);
    }
    setIsLoading(false);
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <Type className="h-6 w-6 text-accent" />
          Typography Pairing
        </CardTitle>
        <CardDescription>Get AI-recommended font pairings that fit your project's style and purpose for optimal readability and aesthetic.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="projectStyle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Style</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Modern, classic, playful" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="projectPurpose"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Purpose</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Marketing, editorial, UI" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Recommending...' : 'Recommend Pairing'}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {(isLoading || result || error) && (
        <CardContent>
          <div className="mt-4 rounded-lg border bg-secondary/50 p-4">
            <h3 className="font-headline text-lg font-semibold mb-4">Recommended Pairing</h3>
            {isLoading && (
              <div className="space-y-4">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {result && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm uppercase tracking-wider text-muted-foreground">Headline</h4>
                  <p className="text-4xl" style={{ fontFamily: `'${result.headlineFont}', sans-serif` }}>
                    {result.headlineFont}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-wider text-muted-foreground">Body</h4>
                  <p className="text-lg" style={{ fontFamily: `'${result.bodyFont}', sans-serif` }}>
                    {result.bodyFont}
                  </p>
                </div>
                <div className="prose prose-sm max-w-none text-foreground">
                  <h4 className="text-sm uppercase tracking-wider text-muted-foreground">Rationale</h4>
                  <p className="text-muted-foreground">{result.rationale}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
