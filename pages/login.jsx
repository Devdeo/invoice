import { useState } from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/router';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export default function LoginPage() {
  const router = useRouter();
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = (e) => {
    e.preventDefault();
    setOtpSent(true);
  };

  const handleVerify = () => {
    router.push('/business-details');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 animate-fade-in">
        <div className="w-full max-w-sm text-center">
            <header className="mb-8 animate-fade-in-down">
                <div className="inline-block p-4 bg-purple-100/80 rounded-full mb-4">
                    <ShieldCheck className="h-12 w-12 text-purple-600" />
                </div>
                <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Verify Your Mobile Number
                </h1>
                <p className="text-muted-foreground mt-2">
                    Secure login for billing
                </p>
            </header>

            {!otpSent ? (
                <form onSubmit={handleSendOtp} className="grid gap-4 animate-fade-in-up">
                    <div className="flex items-center gap-2 rounded-md border border-input bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm pr-3">
                         <span className="pl-3 text-sm font-medium text-muted-foreground">+91</span>
                        <Input
                            id="phone"
                            type="tel"
                            placeholder="Enter your mobile number"
                            className="text-left bg-transparent border-0 ring-offset-transparent focus-visible:ring-transparent focus-visible:ring-offset-0"
                            required
                        />
                    </div>
                    <Button type="submit" size="lg" className="w-full shadow-lg">
                        Send OTP
                    </Button>
                </form>
            ) : (
                <div className="grid gap-6 w-full animate-fade-in-up">
                    <InputOTP maxLength={6}>
                        <InputOTPGroup className="mx-auto">
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                        </InputOTPGroup>
                    </InputOTP>

                    <Button size="lg" className="w-full shadow-lg" onClick={handleVerify}>
                        Verify & Continue
                    </Button>

                    <div className="text-center">
                        <Button variant="link">Didn't receive code? Resend</Button>
                    </div>
                </div>
            )}
        </div>
    </div>
  );
}
