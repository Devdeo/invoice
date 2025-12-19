import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-background p-8">
      <header className="w-full text-center">
        <h1 className="text-4xl font-bold text-primary tracking-tight">
          Dev software free invoicing
        </h1>
      </header>
      
      <main className="w-full max-w-sm">
        <div className="grid gap-4">
          <Input id="phone" type="tel" placeholder="Enter your mobile number" className="text-center" required />
          <Button className="w-full">Next</Button>
        </div>
      </main>
    </div>
  );
}
