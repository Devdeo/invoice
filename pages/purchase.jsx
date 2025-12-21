'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Trash2, Pencil } from 'lucide-react';

export default function PurchasePage() {
    const [suppliers, setSuppliers] = useState([]);
    const [purchases, setPurchases] = useState([]);

    const [newSupplier, setNewSupplier] = useState({ name: '', mobile: '', address: '' });
    const [newPurchase, setNewPurchase] = useState({ productName: '', quantity: '', purchasePrice: '', date: '', paymentStatus: 'Pending' });

    const handleAddSupplier = () => {
        if (newSupplier.name && newSupplier.mobile) {
            setSuppliers([...suppliers, { ...newSupplier, id: Date.now() }]);
            setNewSupplier({ name: '', mobile: '', address: '' });
        }
    };
    
    const handleAddPurchase = () => {
        if (newPurchase.productName && newPurchase.quantity && newPurchase.purchasePrice && newPurchase.date) {
            setPurchases([...purchases, { ...newPurchase, id: Date.now() }]);
            setNewPurchase({ productName: '', quantity: '', purchasePrice: '', date: '', paymentStatus: 'Pending' });
        }
    };

    const handleSupplierInputChange = (e) => {
        setNewSupplier({ ...newSupplier, [e.target.name]: e.target.value });
    };

    const handlePurchaseInputChange = (e) => {
        setNewPurchase({ ...newPurchase, [e.target.name]: e.target.value });
    };

    const handleRadioChange = (value) => {
        setNewPurchase({ ...newPurchase, paymentStatus: value });
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <div className="w-full max-w-6xl mx-auto">
                <header className="py-4 mb-8">
                    <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                        Purchase & Supplier Management
                    </h1>
                </header>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Supplier Management */}
                    <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm animate-fade-in-down">
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Add New Supplier</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="supplier-name">Supplier Name</Label>
                                <Input id="supplier-name" name="name" value={newSupplier.name} onChange={handleSupplierInputChange} placeholder="Enter supplier name" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="supplier-mobile">Mobile</Label>
                                <Input id="supplier-mobile" name="mobile" type="tel" value={newSupplier.mobile} onChange={handleSupplierInputChange} placeholder="Enter mobile number" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="supplier-address">Address</Label>
                                <Input id="supplier-address" name="address" value={newSupplier.address} onChange={handleSupplierInputChange} placeholder="Enter address" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleAddSupplier}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Supplier
                            </Button>
                        </CardFooter>
                    </Card>
                    
                    {/* Purchase Entry */}
                    <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm animate-fade-in-down" style={{animationDelay: '150ms'}}>
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Add New Purchase</CardTitle>
                        </CardHeader>
                        <CardContent className="grid gap-4">
                           <div className="grid md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="product-name">Product Name</Label>
                                    <Input id="product-name" name="productName" value={newPurchase.productName} onChange={handlePurchaseInputChange} placeholder="Product" />
                                </div>
                                 <div className="grid gap-2">
                                    <Label htmlFor="date">Date</Label>
                                    <Input id="date" name="date" type="date" value={newPurchase.date} onChange={handlePurchaseInputChange} />
                                </div>
                           </div>
                           <div className="grid md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="quantity">Quantity</Label>
                                    <Input id="quantity" name="quantity" type="number" value={newPurchase.quantity} onChange={handlePurchaseInputChange} placeholder="0" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="purchase-price">Purchase Price</Label>
                                    <Input id="purchase-price" name="purchasePrice" type="number" value={newPurchase.purchasePrice} onChange={handlePurchaseInputChange} placeholder="0.00" />
                                </div>
                           </div>
                             <div className="grid gap-2">
                                <Label>Payment Status</Label>
                                <RadioGroup value={newPurchase.paymentStatus} onValueChange={handleRadioChange} className="flex items-center space-x-4 pt-2">
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="Paid" id="status-paid" /><Label htmlFor="status-paid">Paid</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="Pending" id="status-pending" /><Label htmlFor="status-pending">Pending</Label></div>
                                </RadioGroup>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={handleAddPurchase}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Purchase
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8 mt-8">
                    {/* Supplier List */}
                    <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm animate-fade-in-up">
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Supplier List</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead>Mobile</TableHead>
                                            <TableHead>Address</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {suppliers.length > 0 ? suppliers.map((s) => (
                                            <TableRow key={s.id}>
                                                <TableCell>{s.name}</TableCell>
                                                <TableCell>{s.mobile}</TableCell>
                                                <TableCell>{s.address}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-100">
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        )) : (
                                            <TableRow>
                                                <TableCell colSpan="4" className="text-center p-8 text-muted-foreground">No suppliers added yet.</TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Purchase List */}
                     <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm animate-fade-in-up" style={{animationDelay: '150ms'}}>
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Purchase History</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Product</TableHead>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Price</TableHead>
                                            <TableHead>Status</TableHead>
                                             <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {purchases.length > 0 ? purchases.map((p) => (
                                            <TableRow key={p.id}>
                                                <TableCell>{p.productName} (x{p.quantity})</TableCell>
                                                <TableCell>{new Date(p.date).toLocaleDateString()}</TableCell>
                                                <TableCell>${parseFloat(p.purchasePrice).toFixed(2)}</TableCell>
                                                <TableCell>
                                                    <span className={`px-2 py-1 rounded-full text-xs ${p.paymentStatus === 'Paid' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'}`}>
                                                        {p.paymentStatus}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-100">
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        )) : (
                                            <TableRow>
                                                <TableCell colSpan="5" className="text-center p-8 text-muted-foreground">No purchase history yet.</TableCell>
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
