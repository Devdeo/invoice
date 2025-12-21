'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';

export default function AddSupplierPage() {
  const router = useRouter();
  const { fromPurchase } = router.query;
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    mobile: '',
    address: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewSupplier({ ...newSupplier, [name]: value });
  };

  const handleAddSupplier = () => {
    if (newSupplier.name && newSupplier.mobile) {
      console.log("Adding supplier:", newSupplier);
      // Here you would typically handle the state update or API call
      if (fromPurchase) {
        router.push('/add-purchase');
      } else {
        router.push('/supplier-list');
      }
    }
  };

  const handleBack = () => {
    if (fromPurchase) {
      router.push('/add-purchase');
    } else {
      router.back();
    }
  };


  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
       <Card className="w-full max-w-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
            <div className="relative flex items-center justify-center">
                 <Button variant="ghost" size="icon" className="absolute left-0" onClick={handleBack}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Add New Supplier
                </CardTitle>
            </div>
        </CardHeader>
        <CardContent>
            <div className="p-6 rounded-lg border bg-white/30">
              <div className="grid grid-cols-1 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="supplier-name">Supplier Name</Label>
                  <Input id="supplier-name" name="name" value={newSupplier.name} onChange={handleInputChange} placeholder="Enter supplier name" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="mobile-number">Mobile Number</Label>
                  <Input id="mobile-number" name="mobile" type="tel" value={newSupplier.mobile} onChange={handleInputChange} placeholder="Enter mobile number" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" value={newSupplier.address} onChange={handleInputChange} placeholder="Enter address" />
                </div>
              </div>
              <div className="flex justify-end mt-6">
                <Button onClick={handleAddSupplier} size="lg">
                    <PlusCircle className="mr-2 h-5 w-5" /> Add Supplier
                </Button>
              </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
