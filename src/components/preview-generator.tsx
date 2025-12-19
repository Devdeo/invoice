
import Image from 'next/image';
import { Monitor, Tablet, Smartphone } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(img => img.id === 'template-hero');
const cardImage1 = PlaceHolderImages.find(img => img.id === 'template-card-1');

const MockWebsiteContent = () => (
  <div className="w-full bg-white text-black">
    <header className="bg-gray-100 p-2 flex justify-between items-center">
      <div className="h-3 w-16 bg-gray-300 rounded"></div>
      <div className="flex gap-2">
        <div className="h-2 w-8 bg-gray-300 rounded"></div>
        <div className="h-2 w-8 bg-gray-300 rounded"></div>
      </div>
    </header>
    <main className="p-2 md:p-4">
      <div className="relative w-full h-16 md:h-32 mb-4 bg-gray-200 rounded-md overflow-hidden">
        {heroImage && <Image src={heroImage.imageUrl} alt={heroImage.description} data-ai-hint={heroImage.imageHint} layout="fill" objectFit="cover" />}
      </div>
      <div className="h-4 md:h-6 w-3/4 bg-gray-300 rounded mb-2"></div>
      <div className="h-2 md:h-3 w-1/2 bg-gray-200 rounded mb-4"></div>
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-gray-100 p-1 md:p-2 rounded-md">
            <div className="relative w-full h-8 md:h-16 bg-gray-200 rounded-sm mb-1 overflow-hidden">
                {cardImage1 && <Image src={cardImage1.imageUrl} alt={cardImage1.description} data-ai-hint={cardImage1.imageHint} layout="fill" objectFit="cover" />}
            </div>
            <div className="h-2 w-full bg-gray-200 rounded"></div>
        </div>
        <div className="bg-gray-100 p-1 md:p-2 rounded-md">
            <div className="relative w-full h-8 md:h-16 bg-gray-200 rounded-sm mb-1 overflow-hidden">
                 {heroImage && <Image src={heroImage.imageUrl} alt={heroImage.description} data-ai-hint={heroImage.imageHint} layout="fill" objectFit="cover" />}
            </div>
            <div className="h-2 w-full bg-gray-200 rounded"></div>
        </div>
      </div>
    </main>
  </div>
);

const DevicePreview = ({ device, children }: { device: 'desktop' | 'tablet' | 'mobile', children: React.ReactNode }) => {
  const deviceStyles = {
    desktop: 'w-[400px] h-[250px] md:w-[600px] md:h-[375px] rounded-t-lg',
    tablet: 'w-[250px] h-[350px] md:w-[300px] md:h-[400px] rounded-xl',
    mobile: 'w-[140px] h-[280px] md:w-[150px] md:h-[300px] rounded-2xl',
  };

  const Icon = {
    desktop: Monitor,
    tablet: Tablet,
    mobile: Smartphone,
  }[device];

  return (
    <div className="flex flex-col items-center gap-2 flex-shrink-0">
        <Icon className="h-6 w-6 text-muted-foreground"/>
        <div className={`bg-gray-800 p-1.5 ${device === 'desktop' ? 'pt-4' : 'p-2'} rounded-lg shadow-xl ring-2 ring-gray-900/50`}>
          <div className={deviceStyles[device] + " overflow-hidden bg-white"}>
            <div className="transform origin-top-left" style={{ scale: device === 'mobile' ? 0.35 : (device === 'tablet' ? 0.6 : 0.6) }}>
                <div className="w-[400px]">
                    {children}
                </div>
            </div>
          </div>
          {device === 'desktop' && <div className="h-4 bg-gray-800 border-t border-gray-700 rounded-b-lg flex justify-center items-center"><div className="w-16 h-1 bg-gray-700 rounded-full"></div></div>}
        </div>
    </div>
  );
};

export default function PreviewGenerator() {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <Monitor className="h-6 w-6 text-accent" />
          Device Previews
        </CardTitle>
        <CardDescription>
          Visualize your designs in real-world scenarios. Here is a sample layout across different devices.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto pb-4">
            <div className="flex justify-center items-end gap-4 md:gap-8 p-4 min-w-[800px]">
                <DevicePreview device="desktop">
                    <MockWebsiteContent />
                </DevicePreview>
                <DevicePreview device="tablet">
                    <MockWebsiteContent />
                </DevicePreview>
                <DevicePreview device="mobile">
                    <MockWebsiteContent />
                </DevicePreview>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
