import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      <header className="absolute top-8 text-center">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 tracking-tight">
          Dev software free invoicing
        </h1>
      </header>
      
      <main className="w-full max-w-sm">
        <div className="grid gap-4">
          <Input id="phone" type="tel" placeholder="+91 Enter your mobile number" className="text-center" required />
        </div>
      </main>

      <div className="absolute bottom-8 right-8">
        <Button size="lg" className="w-full">
          Next <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
