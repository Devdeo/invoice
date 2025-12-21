import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/router';


export default function LoginPage() {
  const router = useRouter();

  const handleNext = () => {
    router.push('/otp-verification');
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 p-8 animate-fade-in">
      <header className="absolute top-16 text-center animate-fade-in-down">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
          Dev software free invoicing
        </h1>
      </header>

      <div className="absolute bottom-8 w-full max-w-sm px-8 animate-fade-in-up">
        <div className="grid gap-4">
          <Input
            id="phone"
            type="tel"
            placeholder="+91 Enter your mobile number"
            className="text-center bg-white/50 backdrop-blur-sm"
            required
          />
          <Button size="lg" className="w-full shadow-lg" onClick={handleNext}>
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
