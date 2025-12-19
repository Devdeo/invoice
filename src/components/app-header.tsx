
import { Brush } from 'lucide-react';

const AppHeader = () => {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Brush className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-2xl font-bold tracking-tighter text-foreground">
            Design Assistant
          </h1>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
