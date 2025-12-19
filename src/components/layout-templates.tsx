
import Image from 'next/image';
import { LayoutTemplate } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(img => img.id === 'template-hero');
const cardImage1 = PlaceHolderImages.find(img => img.id === 'template-card-1');
const cardImage2 = PlaceHolderImages.find(img => img.id === 'template-card-2');
const cardImage3 = PlaceHolderImages.find(img => img.id === 'template-card-3');
const avatarImage = PlaceHolderImages.find(img => img.id === 'template-avatar');


export default function LayoutTemplates() {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <LayoutTemplate className="h-6 w-6 text-accent" />
          Layout Templates
        </CardTitle>
        <CardDescription>
          Browse a variety of responsive layout templates to kickstart your design process.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {/* Template 1: Landing Page */}
        <div className="rounded-lg border p-4">
          <h3 className="font-headline mb-2 text-lg">Landing Page Hero</h3>
          <div className="h-64 w-full overflow-hidden rounded-md bg-secondary p-4">
            <div className="h-full w-full rounded bg-background p-2 shadow-sm">
              <div className="h-1/3 w-full relative mb-2 overflow-hidden rounded-sm">
                {heroImage && <Image src={heroImage.imageUrl} alt={heroImage.description} data-ai-hint={heroImage.imageHint} fill className="object-cover" />}
              </div>
              <div className="h-2 w-1/2 rounded bg-muted"></div>
              <div className="mt-2 h-2 w-3/4 rounded bg-muted/70"></div>
            </div>
          </div>
        </div>

        {/* Template 2: Blog Post */}
        <div className="rounded-lg border p-4">
          <h3 className="font-headline mb-2 text-lg">Blog Post</h3>
          <div className="h-64 w-full overflow-hidden rounded-md bg-secondary p-4">
            <div className="h-full w-full rounded bg-background p-2 shadow-sm">
              <div className="h-3 w-3/4 rounded bg-muted mb-4"></div>
              <div className="h-2 w-1/2 rounded bg-muted/70 mb-2"></div>
              <div className="space-y-1">
                <div className="h-2 w-full rounded bg-muted/50"></div>
                <div className="h-2 w-full rounded bg-muted/50"></div>
                <div className="h-2 w-5/6 rounded bg-muted/50"></div>
              </div>
              <div className="mt-4 h-16 w-full relative overflow-hidden rounded-sm">
                 {cardImage1 && <Image src={cardImage1.imageUrl} alt={cardImage1.description} data-ai-hint={cardImage1.imageHint} fill className="object-cover" />}
              </div>
            </div>
          </div>
        </div>

        {/* Template 3: Card Grid */}
        <div className="rounded-lg border p-4">
          <h3 className="font-headline mb-2 text-lg">3-Column Card Grid</h3>
          <div className="h-64 w-full overflow-hidden rounded-md bg-secondary p-4">
            <div className="grid h-full w-full grid-cols-3 gap-2">
              <div className="rounded bg-background p-1 shadow-sm">
                <div className="h-1/2 w-full relative mb-1 overflow-hidden rounded-sm">
                    {cardImage1 && <Image src={cardImage1.imageUrl} alt={cardImage1.description} data-ai-hint={cardImage1.imageHint} fill className="object-cover" />}
                </div>
                <div className="h-2 w-full rounded bg-muted"></div>
              </div>
              <div className="rounded bg-background p-1 shadow-sm">
                <div className="h-1/2 w-full relative mb-1 overflow-hidden rounded-sm">
                    {cardImage2 && <Image src={cardImage2.imageUrl} alt={cardImage2.description} data-ai-hint={cardImage2.imageHint} fill className="object-cover" />}
                </div>
                <div className="h-2 w-full rounded bg-muted"></div>
              </div>
              <div className="rounded bg-background p-1 shadow-sm">
                <div className="h-1/2 w-full relative mb-1 overflow-hidden rounded-sm">
                    {cardImage3 && <Image src={cardImage3.imageUrl} alt={cardImage3.description} data-ai-hint={cardImage3.imageHint} fill className="object-cover" />}
                </div>
                <div className="h-2 w-full rounded bg-muted"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Template 4: Dashboard */}
        <div className="rounded-lg border p-4">
          <h3 className="font-headline mb-2 text-lg">Dashboard</h3>
          <div className="h-64 w-full overflow-hidden rounded-md bg-secondary p-4">
            <div className="flex h-full w-full gap-2">
              <div className="w-1/4 rounded bg-background/50 p-2">
                <div className="h-4 w-4 rounded-full bg-muted mb-4"></div>
                <div className="h-2 w-full rounded bg-muted mb-1.5"></div>
                <div className="h-2 w-full rounded bg-muted mb-1.5"></div>
                <div className="h-2 w-full rounded bg-muted/70"></div>
              </div>
              <div className="flex-1 rounded bg-background p-2 shadow-sm">
                <div className="h-3 w-1/3 rounded bg-muted mb-2"></div>
                <div className="h-1/2 w-full rounded-sm bg-muted/50"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Template 5: Profile */}
        <div className="rounded-lg border p-4">
          <h3 className="font-headline mb-2 text-lg">User Profile</h3>
          <div className="h-64 w-full overflow-hidden rounded-md bg-secondary p-4">
            <div className="rounded bg-background p-4 shadow-sm h-full flex flex-col items-center justify-center">
              <div className="relative h-16 w-16 rounded-full mb-2 overflow-hidden">
                {avatarImage && <Image src={avatarImage.imageUrl} alt={avatarImage.description} data-ai-hint={avatarImage.imageHint} fill className="object-cover" />}
              </div>
              <div className="h-3 w-24 rounded bg-muted mb-2"></div>
              <div className="h-2 w-32 rounded bg-muted/70"></div>
            </div>
          </div>
        </div>

        {/* Template 6: Pricing Table */}
        <div className="rounded-lg border p-4">
          <h3 className="font-headline mb-2 text-lg">Pricing Table</h3>
          <div className="h-64 w-full overflow-hidden rounded-md bg-secondary p-4">
            <div className="grid h-full w-full grid-cols-2 gap-2">
              <div className="rounded border-2 border-primary bg-background p-2 shadow-lg flex flex-col">
                <div className="h-2 w-1/2 rounded bg-primary/50 mb-2"></div>
                <div className="h-4 w-1/3 rounded bg-muted mb-auto"></div>
                <div className="h-6 w-full rounded bg-primary"></div>
              </div>
               <div className="rounded bg-background p-2 shadow-sm flex flex-col">
                <div className="h-2 w-1/2 rounded bg-muted mb-2"></div>
                <div className="h-4 w-1/3 rounded bg-muted mb-auto"></div>
                <div className="h-6 w-full rounded bg-muted"></div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
