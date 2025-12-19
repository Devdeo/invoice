
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ImageIcon } from 'lucide-react';

import { curateDesignAssets } from '@/ai/flows/curate-design-assets';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  projectContext: z.string().min(3, 'Please describe the project context.'),
  assetType: z.enum(['icon', 'image']),
  popularity: z.enum(['high', 'medium', 'low']),
});

type FormValues = z.infer<typeof formSchema>;

export default function AssetLibrary() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<string[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectContext: '',
      assetType: 'image',
      popularity: 'medium',
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    setResults(null);
    setError(null);
    try {
      const response = await curateDesignAssets(data);
      if (response.assets.length === 0) {
        setError('No assets found for your query. Try being more specific or changing the parameters.');
      } else {
        setResults(response.assets);
      }
    } catch (e) {
      setError('An error occurred while curating assets. Please try again.');
      console.error(e);
    }
    setIsLoading(false);
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <ImageIcon className="h-6 w-6 text-accent" />
          Asset Library
        </CardTitle>
        <CardDescription>
          Curate a collection of icons and images for your project. AI will help suggest assets based on context and popularity.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <FormField
              control={form.control}
              name="projectContext"
              render={({ field }) => (
                <FormItem className="md:col-span-3">
                  <FormLabel>Project Context</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., A mobile app for food delivery" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="assetType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asset Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an asset type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="image">Image</SelectItem>
                      <SelectItem value="icon">Icon</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="popularity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Popularity</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select popularity" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Curating...' : 'Curate Assets'}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {(isLoading || results || error) && (
        <CardContent>
          <div className="mt-4 rounded-lg border bg-secondary/50 p-4">
            <h3 className="font-headline text-lg font-semibold mb-4">Curated Assets</h3>
            {isLoading && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-square w-full rounded-md" />
                ))}
              </div>
            )}
            {error && !isLoading && <p className="text-destructive">{error}</p>}
            {results && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.map((url, i) => (
                  <div key={i} className="relative aspect-square w-full overflow-hidden rounded-md border bg-background transition-transform hover:scale-105">
                    <Image src={url} alt={`Curated asset ${i + 1}`} fill sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw" className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
