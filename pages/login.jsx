import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-sm">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl">Dev software free invoicing</CardTitle>
          <CardDescription>Enter your mobile number to login</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="phone">Mobile Number</Label>
            <Input id="phone" type="tel" placeholder="+91 98765 43210" required />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Send OTP</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
