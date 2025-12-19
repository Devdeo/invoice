
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Palette, Copy } from 'lucide-react';
import { suggestColorPalette, SuggestColorPaletteOutput } from '@/ai/flows/suggest-color-palette';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  theme: z.string().min(3, 'Please enter a theme (at least 3 characters).'),
});

type FormValues = z.infer<typeof formSchema>;

export default function ColorPaletteSuggester() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SuggestColorPaletteOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      theme: '',
    },
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: `Color ${text} has been copied.`,
    });
  };

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await suggestColorPalette(data);
      setResult(response);
    } catch (e) {
      setError('An error occurred while suggesting a palette. Please try again.');
      console.error(e);
    }
    setIsLoading(false);
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <Palette className="h-6 w-6 text-accent" />
          Color Palette Suggestion
        </CardTitle>
        <CardDescription>Get AI-powered color palette suggestions. Just enter a theme, mood, or concept to start.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="theme"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Theme or Concept</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 'Coastal Sunrise', 'Cyberpunk Noir', 'Autumn Forest'" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Suggesting...' : 'Suggest Palette'}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {(isLoading || result || error) && (
        <CardContent>
          <div className="mt-4 rounded-lg border bg-secondary/50 p-4">
            <h3 className="font-headline text-lg font-semibold mb-2">Suggested Palette</h3>
            {isLoading && (
              <div className="space-y-4">
                <div className="flex h-16 space-x-2">
                  <Skeleton className="h-full w-1/5 rounded-md" />
                  <Skeleton className="h-full w-1/5 rounded-md" />
                  <Skeleton className="h-full w-1/5 rounded-md" />
                  <Skeleton className="h-full w-1/5 rounded-md" />
                  <Skeleton className="h-full w-1/5 rounded-md" />
                </div>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {result && (
              <div className="space-y-4">
                <div className="flex h-20 gap-2 md:h-24">
                  {result.palette.map((color) => (
                    <div key={color} className="group relative h-full flex-1 rounded-lg shadow-inner" style={{ backgroundColor: color }}>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute bottom-1 right-1 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => copyToClipboard(color)}
                      >
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy color {color}</span>
                      </Button>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-medium text-foreground">{result.palette.join(', ')}</p>
                  <p className="text-muted-foreground">{result.description}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
