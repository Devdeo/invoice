'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function BusinessDetailsPage() {
  const [hasGst, setHasGst] = useState('no');
  const router = useRouter();

  useEffect(() => {
    const savedGstStatus = localStorage.getItem('hasGst');
    if (savedGstStatus) {
      setHasGst(savedGstStatus);
    }
  }, []);

  const handleGstChange = (value) => {
    setHasGst(value);
    localStorage.setItem('hasGst', value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push('/bank-details');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 animate-fade-in-down">
      <Card className="w-full max-w-lg bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Business Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="business-name">Name of Business</Label>
              <Input id="business-name" placeholder="Enter your business name" />
            </div>
            <div className="grid gap-2">
              <Label>Do you have a GST number?</Label>
              <RadioGroup value={hasGst} onValueChange={handleGstChange} className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="gst-yes" />
                  <Label htmlFor="gst-yes">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="gst-no" />
                  <Label htmlFor="gst-no">No</Label>
                </div>
              </RadioGroup>
            </div>
            {hasGst === 'yes' && (
              <div className="grid gap-2 animate-fade-in">
                <Label htmlFor="gst-number">GST Number</Label>
                <Input id="gst-number" placeholder="Enter your GSTIN" />
              </div>
            )}
            <div className="grid gap-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" placeholder="Enter your business address" />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="owner-name">Owner Name</Label>
              <Input id="owner-name" placeholder="Enter owner's name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pan-number">PAN Number</Label>
              <Input id="pan-number" placeholder="Enter your PAN" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email <span className="text-muted-foreground">(Optional)</span></Label>
              <Input id="email" type="email" placeholder="Enter your email" />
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
