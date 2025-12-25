'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Pencil, Trash2, FileUp, Search, FileSpreadsheet, ArrowLeft } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/router';

export default function InventoryPage() {
    const router = useRouter();
    const [products, setProducts] = useState([
        { name: 'Sample Product', unit: 'pcs', purchasePrice: '8.00', salePrice: '10.00', hsnCode: '9988' },
    ]);
    const [newProduct, setNewProduct] = useState({ name: '', unit: '', purchasePrice: '', salePrice: '', hsnCode: '' });
    const [showGst, setShowGst] = useState(false);

    useEffect(() => {
        const gstStatus = localStorage.getItem('hasGst');
        setShowGst(gstStatus === 'yes');
    }, []);

    const handleAddProduct = () => {
        if (newProduct.name && newProduct.unit && newProduct.purchasePrice && newProduct.salePrice) {
            setProducts([...products, newProduct]);
            setNewProduct({ name: '', unit: '', purchasePrice: '', salePrice: '', hsnCode: '' });
        }
    };

    const handleNewProductChange = (e) => {
        setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    };

    const handleSelectChange = (name, value) => {
      setNewProduct({ ...newProduct, [name]: value });
    };
    
    const handleRemoveProduct = (index) => {
        const newProducts = products.filter((_, i) => i !== index);
        setProducts(newProducts);
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <div className="lg:col-span-2">
                     <header className="py-4 mb-4 text-center">
                        <div className="flex items-center justify-between">
                            <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                                <ArrowLeft className="h-6 w-6" />
                            </Button>
                            <h1 className="text-4xl font-bold text-center flex-grow text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                                Inventory Management
                            </h1>
                            <div className="w-10"></div>
                        </div>
                    </header>
                </div>
                
                <div className="lg:col-span-1 animate-fade-in-down">
                    <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Add New Product</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="product-name">Product Name</Label>
                                    <Input id="product-name" name="name" value={newProduct.name} onChange={handleNewProductChange} placeholder="Enter product name" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="unit">Unit</Label>
                                    <Input id="unit" name="unit" value={newProduct.unit} onChange={handleNewProductChange} placeholder="e.g., pcs, kg" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="purchasePrice">Purchase Price</Label>
                                    <Input id="purchasePrice" name="purchasePrice" type="number" value={newProduct.purchasePrice} onChange={handleNewProductChange} placeholder="0.00" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="salePrice">Sale Price</Label>
                                    <Input id="salePrice" name="salePrice" type="number" value={newProduct.salePrice} onChange={handleNewProductChange} placeholder="0.00" />
                                </div>
                                {showGst && (
                                <div className="grid gap-2 md:col-span-2">
                                    <Label htmlFor="hsn-code">HSN Code</Label>
                                    <Select onValueChange={(v) => handleSelectChange('hsnCode', v)} value={newProduct.hsnCode}>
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
                            </div>
                        </CardContent>
                        <CardFooter className="flex items-center justify-between">
                            <Button variant="outline">
                                <FileUp className="mr-2 h-4 w-4" /> Add from Excel
                            </Button>
                            <Button onClick={handleAddProduct}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Product
                            </Button>
                        </CardFooter>
                    </Card>
                </div>

                <div className="lg:col-span-1 animate-fade-in-up">
                    <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Current Inventory</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center mb-4">
                                <div className="relative w-full max-w-xs">
                                    <Input placeholder="Search products..." className="pl-10" />
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                </div>
                                <Button variant="outline">
                                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                                    Export
                                </Button>
                            </div>
                            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Product Name</TableHead>
                                            <TableHead>Unit</TableHead>
                                            {showGst && <TableHead>HSN Code</TableHead>}
                                            <TableHead>Purchase Price</TableHead>
                                            <TableHead>Sale Price</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {products.map((product, index) => (
                                            <TableRow key={index} className="animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
                                                <TableCell className="font-medium">{product.name}</TableCell>
                                                <TableCell>{product.unit}</TableCell>
                                                {showGst && <TableCell>{product.hsnCode}</TableCell>}
                                                <TableCell>₹{product.purchasePrice}</TableCell>
                                                <TableCell>₹{product.salePrice}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon" className="text-blue-500 hover:text-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/50">
                                                        <Pencil className="h-5 w-5" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveProduct(index)} className="text-red-500 hover:text-red-700 hover:bg-red-100 dark:hover:bg-red-900/50">
                                                        <Trash2 className="h-5 w-5" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                        {products.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={showGst ? 6 : 5} className="p-8 text-center text-muted-foreground">
                                                No products in inventory. Add your first product to see it here.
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
