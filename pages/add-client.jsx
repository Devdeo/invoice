'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';

export default function AddClientPage() {
  const router = useRouter();
  const [newClient, setNewClient] = useState({
    name: '',
    mobile: '',
    address: '',
    gstin: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewClient({ ...newClient, [name]: value });
  };

  const handleAddClient = () => {
    if (newClient.name) {
      console.log("Adding client:", newClient);
      // In a real app, you'd add to state/DB and then navigate
      router.push('/client-list');
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
       <Card className="w-full max-w-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
            <div className="relative flex items-center justify-center">
                 <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.back()}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Add New Client
                </CardTitle>
            </div>
        </CardHeader>
        <CardContent>
            <div className="p-6 rounded-lg border bg-white/30">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="client-name">Client Name</Label>
                  <Input id="client-name" name="name" value={newClient.name} onChange={handleInputChange} placeholder="Enter client's name" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="mobile-number">Mobile Number <span className="text-muted-foreground">(Optional)</span></Label>
                  <Input id="mobile-number" name="mobile" type="tel" value={newClient.mobile} onChange={handleInputChange} placeholder="Enter mobile number" />
                </div>
                <div className="grid gap-2 md:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" value={newClient.address} onChange={handleInputChange} placeholder="Enter address" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="gstin">GSTIN <span className="text-muted-foreground">(Optional)</span></Label>
                  <Input id="gstin" name="gstin" value={newClient.gstin} onChange={handleInputChange} placeholder="Enter GSTIN" />
                </div>
              </div>
              <div className="flex justify-end mt-6">
                <Button onClick={handleAddClient} size="lg">
                    <PlusCircle className="mr-2 h-5 w-5" /> Add Client
                </Button>
              </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
