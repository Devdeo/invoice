'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Upload } from 'lucide-react';

export default function BusinessDetailsPage() {
  const [hasGst, setHasGst] = useState('no');
  const [businessName, setBusinessName] = useState('');
  const [address, setAddress] = useState('');
  const [hasLogo, setHasLogo] = useState('no');
  const [hasWebsite, setHasWebsite] = useState('no');
  const [hasInsta, setHasInsta] = useState('no');
  const [hasFacebook, setHasFacebook] = useState('no');
  const [hasX, setHasX] = useState('no');
  const router = useRouter();

  useEffect(() => {
    // Clear old single business data for migration
    if (localStorage.getItem('businessName')) {
        localStorage.removeItem('businessName');
        localStorage.removeItem('businessAddress');
    }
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
    const businesses = JSON.parse(localStorage.getItem('businesses') || '[]');
    const newBusiness = {
      id: `biz_${Date.now()}`,
      name: businessName,
      address: address,
      // Storing other details from the form as well
      hasGst: hasGst,
      gstNumber: e.target['gst-number']?.value || '',
      ownerName: e.target['owner-name'].value,
      panNumber: e.target['pan-number'].value,
      email: e.target['email'].value,
      website: e.target['website-url']?.value || '',
      instagram: e.target['insta-url']?.value || '',
      facebook: e.target['facebook-url']?.value || '',
      x: e.target['x-url']?.value || '',
    };
    const updatedBusinesses = [...businesses, newBusiness];
    localStorage.setItem('businesses', JSON.stringify(updatedBusinesses));
    localStorage.setItem('currentBusinessId', newBusiness.id);

    router.push('/bank-details');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 animate-fade-in-down">
      <Card className="w-full max-w-lg bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Business Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="business-name">Name of Business</Label>
              <Input id="business-name" placeholder="Enter your business name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} required />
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
              <Input id="address" placeholder="Enter your business address" value={address} onChange={(e) => setAddress(e.target.value)} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="owner-name">Owner Name</Label>
              <Input id="owner-name" placeholder="Enter owner's name" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="pan-number">PAN Number</Label>
              <Input id="pan-number" placeholder="Enter your PAN" required/>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email <span className="text-muted-foreground">(Optional)</span></Label>
              <Input id="email" type="email" placeholder="Enter your email" />
            </div>

            <div className="border-t pt-6 grid gap-6">
                <div className="grid gap-2">
                    <Label>Do you have a logo for your business?</Label>
                    <RadioGroup value={hasLogo} onValueChange={setHasLogo} className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="logo-yes" /><Label htmlFor="logo-yes">Yes</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="logo-no" /><Label htmlFor="logo-no">No</Label></div>
                    </RadioGroup>
                </div>
                {hasLogo === 'yes' && (
                  <div className="grid gap-2 animate-fade-in">
                      <Label htmlFor="logo-upload">Upload Logo</Label>
                      <Button variant="outline" asChild>
                        <label htmlFor="logo-upload-input" className="cursor-pointer flex items-center">
                          <Upload className="mr-2 h-4 w-4" />
                          Select file
                          <input id="logo-upload-input" type="file" className="sr-only" />
                        </label>
                      </Button>
                  </div>
                )}

                 <div className="grid gap-2">
                    <Label>Do you have a website?</Label>
                    <RadioGroup value={hasWebsite} onValueChange={setHasWebsite} className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="website-yes" /><Label htmlFor="website-yes">Yes</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="website-no" /><Label htmlFor="website-no">No</Label></div>
                    </RadioGroup>
                </div>
                {hasWebsite === 'yes' && (
                <div className="grid gap-2 animate-fade-in">
                    <Label htmlFor="website-url">Website URL</Label>
                    <Input id="website-url" placeholder="https://example.com" />
                </div>
                )}

                <div className="grid gap-2">
                    <Label>Do you have an Instagram page?</Label>
                    <RadioGroup value={hasInsta} onValueChange={setHasInsta} className="flex items-center space-x-4">
                         <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="insta-yes" /><Label htmlFor="insta-yes">Yes</Label></div>
                         <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="insta-no" /><Label htmlFor="insta-no">No</Label></div>
                    </RadioGroup>
                </div>
                {hasInsta === 'yes' && (
                <div className="grid gap-2 animate-fade-in">
                    <Label htmlFor="insta-url">Instagram Page URL</Label>
                    <Input id="insta-url" placeholder="https://instagram.com/yourpage" />
                </div>
                )}

                <div className="grid gap-2">
                    <Label>Do you have a Facebook page?</Label>
                    <RadioGroup value={hasFacebook} onValueChange={setHasFacebook} className="flex items-center space-x-4">
                         <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="fb-yes" /><Label htmlFor="fb-yes">Yes</Label></div>
                         <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="fb-no" /><Label htmlFor="fb-no">No</Label></div>
                    </RadioGroup>
                </div>
                {hasFacebook === 'yes' && (
                <div className="grid gap-2 animate-fade-in">
                    <Label htmlFor="facebook-url">Facebook Page URL</Label>
                    <Input id="facebook-url" placeholder="https://facebook.com/yourpage" />
                </div>
                )}

                 <div className="grid gap-2">
                    <Label>Do you have an X (Twitter) page?</Label>
                    <RadioGroup value={hasX} onValueChange={setHasX} className="flex items-center space-x-4">
                         <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="x-yes" /><Label htmlFor="x-yes">Yes</Label></div>
                         <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="x-no" /><Label htmlFor="x-no">No</Label></div>
                    </RadioGroup>
                </div>
                {hasX === 'yes' && (
                <div className="grid gap-2 animate-fade-in">
                    <Label htmlFor="x-url">X Page URL</Label>
                    <Input id="x-url" placeholder="https://x.com/yourhandle" />
                </div>
                )}
            </div>

            <Button type="submit" size="lg" className="w-full mt-4">
              Next
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
