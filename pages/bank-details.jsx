import { useRouter } from 'next/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function BankDetailsPage() {
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push('/pricing');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 p-4 animate-fade-in-down">
      <Card className="w-full max-w-lg bg-white/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Bank Account Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="bank-name">Bank Name</Label>
              <Input id="bank-name" placeholder="Enter your bank name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ifsc-code">IFSC Code</Label>
              <Input id="ifsc-code" placeholder="Enter your bank's IFSC code" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="account-number">Account Number</Label>
              <Input id="account-number" type="password" placeholder="Enter your account number" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="verify-account-number">Verify Account Number</Label>
              <Input id="verify-account-number" type="password" placeholder="Re-enter your account number" />
            </div>
            <Button type="submit" size="lg" className="w-full shadow-lg mt-4">
              Next
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
