
'use client';

import { useState, useEffect } from 'react';
import { FileCode2, Copy } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface StyleGuide {
  colors: { name: string; value: string }[];
  fonts: { name: string; value: string }[];
}

export default function StyleGuideExporter() {
  const [styleGuide, setStyleGuide] = useState<StyleGuide | null>(null);
  const [cssCode, setCssCode] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // This code runs only on the client
    const root = document.documentElement;
    const computedStyles = getComputedStyle(root);

    const colors = [
      { name: '--primary', value: computedStyles.getPropertyValue('--primary').trim() },
      { name: '--secondary', value: computedStyles.getPropertyValue('--secondary').trim() },
      { name: '--accent', value: computedStyles.getPropertyValue('--accent').trim() },
      { name: '--background', value: computedStyles.getPropertyValue('--background').trim() },
      { name: '--foreground', value: computedStyles.getPropertyValue('--foreground').trim() },
      { name: '--card', value: computedStyles.getPropertyValue('--card').trim() },
      { name: '--border', value: computedStyles.getPropertyValue('--border').trim() },
    ];
    
    const fonts = [
        { name: 'body', value: computedStyles.fontFamily },
        { name: 'headline', value: '"Space Grotesk", sans-serif' },
    ];

    const guide: StyleGuide = { colors, fonts };
    setStyleGuide(guide);

    const generatedCss = `:root {\n${guide.colors
      .map((c) => `  ${c.name}: hsl(${c.value});`)
      .join('\n')}\n\n  --font-body: ${fonts.find(f=>f.name==='body')?.value};\n  --font-headline: ${fonts.find(f=>f.name==='headline')?.value};\n}`;
    setCssCode(generatedCss);

  }, []);

  const copyToClipboard = () => {
    if (!cssCode) return;
    navigator.clipboard.writeText(cssCode);
    toast({
      title: 'Copied to clipboard!',
      description: 'The CSS style guide has been copied.',
    });
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <FileCode2 className="h-6 w-6 text-accent" />
          Style Guide Exporter
        </CardTitle>
        <CardDescription>
          Export the finalized design tokens as a comprehensive CSS style guide for streamlined implementation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {styleGuide ? (
          <div className="space-y-6">
            <div>
              <h3 className="font-headline text-lg font-semibold mb-2">Colors</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {styleGuide.colors.map((color) => (
                  <div key={color.name} className="flex flex-col">
                    <div className="h-16 w-full rounded-lg border" style={{ backgroundColor: `hsl(${color.value})` }} />
                    <span className="text-sm font-medium mt-1">{color.name}</span>
                    <span className="text-xs text-muted-foreground">hsl({color.value})</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-headline text-lg font-semibold mb-2">Typography</h3>
               <div className="space-y-4">
                <div>
                    <p className="text-sm text-muted-foreground">Headline Font</p>
                    <p className="font-headline text-2xl">{styleGuide.fonts.find(f=>f.name==='headline')?.value.split(',')[0]}</p>
                </div>
                 <div>
                    <p className="text-sm text-muted-foreground">Body Font</p>
                    <p className="font-body text-lg">{styleGuide.fonts.find(f=>f.name==='body')?.value.split(',')[0]}</p>
                </div>
               </div>
            </div>
            <div>
              <h3 className="font-headline text-lg font-semibold mb-2">CSS Export</h3>
              <div className="relative">
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4" />
                  <span className="sr-only">Copy CSS</span>
                </Button>
                <pre className="bg-secondary p-4 rounded-md overflow-x-auto">
                  <code className="font-code text-sm">{cssCode}</code>
                </pre>
              </div>
            </div>
          </div>
        ) : (
          <p>Loading style guide...</p>
        )}
      </CardContent>
    </Card>
  );
}
