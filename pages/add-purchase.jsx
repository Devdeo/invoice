'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';


export default function AddPurchasePage() {
  const router = useRouter();
  // In a real app, suppliers would be fetched from your backend
  const [suppliers] = useState([
    { id: 1, name: 'Supplier A' },
    { id: 2, name: 'Supplier B' },
  ]);

  const [newPurchase, setNewPurchase] = useState({
    supplierId: '',
    productName: '',
    quantity: '',
    purchasePrice: '',
    salePrice: '',
    date: '',
    paymentStatus: 'Pending',
    hsnCode: '',
  });
  const [partialAmount, setPartialAmount] = useState('');

  const [recentPurchases, setRecentPurchases] = useState([]);
  const [showGst, setShowGst] = useState(false);

  useEffect(() => {
    const gstStatus = localStorage.getItem('hasGst');
    setShowGst(gstStatus === 'yes');
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPurchase({ ...newPurchase, [name]: value });
  };

  const handleSelectChange = (name, value) => {
     if (name === 'supplierId' && value === 'add-new') {
        router.push('/add-supplier?fromPurchase=true');
        return;
    }
    setNewPurchase({ ...newPurchase, [name]: value });
  };

  const handleRadioChange = (name, value) => {
    setNewPurchase({ ...newPurchase, [name]: value });
  };
  
  const handleAddPurchase = () => {
    if (newPurchase.productName && newPurchase.quantity && newPurchase.purchasePrice && newPurchase.date) {
        const status = newPurchase.paymentStatus === 'Partially Paid' ? `Partially Paid (${partialAmount})` : newPurchase.paymentStatus;
        const purchaseToAdd = { ...newPurchase, id: Date.now(), paymentStatus: status };
        setRecentPurchases([purchaseToAdd, ...recentPurchases].slice(0, 3));
        setNewPurchase({
            supplierId: '',
            productName: '',
            quantity: '',
            purchasePrice: '',
            salePrice: '',
            date: '',
            paymentStatus: 'Pending',
            hsnCode: '',
        });
        setPartialAmount('');
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
       <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="lg:col-span-1">
                <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                            <ArrowLeft className="h-6 w-6" />
                        </Button>
                        <CardTitle className="text-3xl flex-grow text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                            Add New Purchase
                        </CardTitle>
                        <div className="w-10"></div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="p-6 rounded-lg border bg-white/30 dark:bg-zinc-800/30">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="supplier">Supplier</Label>
                            <Select onValueChange={(v) => handleSelectChange('supplierId', v)} value={newPurchase.supplierId}>
                                <SelectTrigger id="supplier">
                                    <SelectValue placeholder="Select a supplier" />
                                </SelectTrigger>
                                <SelectContent>
                                    {suppliers.map(s => <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>)}
                                    <SelectItem value="add-new">
                                        <span className="flex items-center">
                                            <PlusCircle className="mr-2 h-4 w-4" />
                                            Add New Supplier
                                        </span>
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="product-name">Product Name</Label>
                            <Input id="product-name" name="productName" value={newPurchase.productName} onChange={handleInputChange} placeholder="Product" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="quantity">Quantity</Label>
                            <Input id="quantity" name="quantity" type="number" value={newPurchase.quantity} onChange={handleInputChange} placeholder="0" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="purchase-price">Purchase Price</Label>
                            <Input id="purchase-price" name="purchasePrice" type="number" value={newPurchase.purchasePrice} onChange={handleInputChange} placeholder="0.00" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="sale-price">Sale Price</Label>
                            <Input id="sale-price" name="salePrice" type="number" value={newPurchase.salePrice} onChange={handleInputChange} placeholder="0.00" />
                        </div>
                        {showGst && (
                        <div className="grid gap-2">
                            <Label htmlFor="hsn-code">HSN Code</Label>
                            <Select onValueChange={(v) => handleSelectChange('hsnCode', v)} value={newPurchase.hsnCode}>
                                <SelectTrigger id="hsn-code">
                                    <SelectValue placeholder="Select HSN" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="9988">9988 (5%)</SelectItem>
                                    <SelectItem value="9977">9977 (12%)</SelectItem>
                                    <SelectItem value="9966">9966 (18%)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        )}
                        <div className="grid gap-2 md:col-span-2">
                            <Label htmlFor="date">Date</Label>
                            <Input id="date" name="date" type="date" value={newPurchase.date} onChange={handleInputChange} />
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                            <Label>Payment Status</Label>
                            <RadioGroup name="paymentStatus" value={newPurchase.paymentStatus} onValueChange={(v) => handleRadioChange('paymentStatus', v)} className="flex items-center flex-wrap gap-4 pt-2">
                                <div className="flex items-center space-x-2"><RadioGroupItem value="Draft" id="status-draft" /><Label htmlFor="status-draft">Draft</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="Paid" id="status-paid" /><Label htmlFor="status-paid">Paid</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="Pending" id="status-pending" /><Label htmlFor="status-pending">Pending</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="Partially Paid" id="status-partially" /><Label htmlFor="status-partially">Partially Paid</Label></div>
                            </RadioGroup>
                        </div>
                        {newPurchase.paymentStatus === 'Partially Paid' && (
                            <div className="grid gap-2 animate-fade-in md:col-span-2">
                                <Label htmlFor="partial-amount">Amount Paid</Label>
                                <Input id="partial-amount" type="number" value={partialAmount} onChange={(e) => setPartialAmount(e.target.value)} placeholder="Enter amount paid" className="max-w-sm"/>
                            </div>
                        )}
                    </div>
                    <div className="flex justify-end mt-6">
                        <Button onClick={handleAddPurchase} size="lg">
                            <PlusCircle className="mr-2 h-5 w-5" /> Add Purchase
                        </Button>
                    </div>
                    </div>
                </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1">
                <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up">
                    <CardHeader>
                        <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Purchases</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Qty</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentPurchases.map(p => (
                                    <TableRow key={p.id}>
                                        <TableCell>{p.productName}</TableCell>
                                        <TableCell>{p.quantity}</TableCell>
                                        <TableCell>₹{p.purchasePrice && parseFloat(p.purchasePrice).toFixed(2)}</TableCell>
                                        <TableCell>
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${p.paymentStatus === 'Paid' ? 'bg-green-200 text-green-900 dark:bg-green-800/50 dark:text-green-200' : 'bg-yellow-200 text-yellow-900 dark:bg-yellow-800/50 dark:text-yellow-200'}`}>
                                                {p.paymentStatus}
                                            </span>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                 {recentPurchases.length === 0 && (
                                     <TableRow>
                                        <TableCell colSpan="4" className="p-8 text-center text-muted-foreground">
                                            No recent purchases. Add one to get started.
                                        </TableCell>
                                    </TableRow>
                                 )}
                            </TableBody>
                        </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
