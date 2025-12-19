
import {
  FileCode2,
  ImageIcon,
  LayoutTemplate,
  Monitor,
  Palette,
  Sparkles,
  Type,
} from 'lucide-react';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs';
import AppHeader from '@/components/app-header';
import InspirationGenerator from '@/components/inspiration-generator';
import ColorPaletteSuggester from '@/components/color-palette-suggester';
import TypographyPairer from '@/components/typography-pairer';
import LayoutTemplates from '@/components/layout-templates';
import AssetLibrary from '@/components/asset-library';
import PreviewGenerator from '@/components/preview-generator';
import StyleGuideExporter from '@/components/style-guide-exporter';

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background">
      <AppHeader />
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="inspiration" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-auto md:grid-cols-4 lg:grid-cols-7 mb-8">
            <TabsTrigger value="inspiration">
              <Sparkles className="mr-2" /> Inspiration
            </TabsTrigger>
            <TabsTrigger value="palette">
              <Palette className="mr-2" /> Color Palette
            </TabsTrigger>
            <TabsTrigger value="typography">
              <Type className="mr-2" /> Typography
            </TabsTrigger>
            <TabsTrigger value="layouts">
              <LayoutTemplate className="mr-2" /> Layouts
            </TabsTrigger>
            <TabsTrigger value="assets">
              <ImageIcon className="mr-2" /> Assets
            </TabsTrigger>
            <TabsTrigger value="preview">
              <Monitor className="mr-2" /> Preview
            </TabsTrigger>
            <TabsTrigger value="export">
              <FileCode2 className="mr-2" /> Export
            </TabsTrigger>
          </TabsList>

          <TabsContent value="inspiration">
            <InspirationGenerator />
          </TabsContent>
          <TabsContent value="palette">
            <ColorPaletteSuggester />
          </TabsContent>
          <TabsContent value="typography">
            <TypographyPairer />
          </TabsContent>
          <TabsContent value="layouts">
            <LayoutTemplates />
          </TabsContent>
          <TabsContent value="assets">
            <AssetLibrary />
          </TabsContent>
          <TabsContent value="preview">
            <PreviewGenerator />
          </TabsContent>
          <TabsContent value="export">
            <StyleGuideExporter />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
