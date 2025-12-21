import { Button } from '@/components/ui/button';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { useRouter } from 'next/router';


export default function OtpVerificationPage() {
  const router = useRouter();

  const handleVerify = () => {
    router.push('/business-details');
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 p-8 animate-fade-in">
      <header className="absolute top-16 text-center animate-fade-in-down">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
          Enter Verification Code
        </h1>
        <p className="text-muted-foreground mt-2">
          We have sent a 6-digit code to your mobile number.
        </p>
      </header>

      <div className="absolute bottom-8 w-full max-w-sm px-8 animate-fade-in-up">
        <div className="grid gap-6 w-full">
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
              Verify
            </Button>

            <div className="text-center">
                <Button variant="link">Didn't receive code? Resend</Button>
            </div>
        </div>
      </div>
    </div>
  );
}
