'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function CreateInvoicePage() {
    const [items, setItems] = useState([
        { itemName: '', itemCode: '', quantity: 1, price: '' },
      ]);
    
      const handleAddItem = () => {
        setItems([...items, { itemName: '', itemCode: '', quantity: 1, price: '' }]);
      };
    
      const handleRemoveItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
      };
    
      const handleItemChange = (index, event) => {
        const newItems = [...items];
        newItems[index][event.target.name] = event.target.value;
        setItems(newItems);
      };


  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-3xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Create New Invoice
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="grid gap-2">
                <Label htmlFor="customer">Customer</Label>
                <Select>
                    <SelectTrigger id="customer">
                        <SelectValue placeholder="Select a customer" />
                    </SelectTrigger>
                    <SelectContent>
                        {/* In a real app, you'd fetch customers */}
                        <SelectItem value="1">Sample Customer 1</SelectItem>
                        <SelectItem value="2">Sample Customer 2</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-purple-800">Items</h3>
            <div className="grid gap-6">
                {items.map((item, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end p-4 rounded-lg border bg-white/30 animate-fade-in-up" style={{animationDelay: `${index * 100}ms`}}>
                        <div className="grid gap-2 col-span-12 md:col-span-5">
                            <Label htmlFor={`item-name-${index}`}>Item Name</Label>
                            <Input id={`item-name-${index}`} name="itemName" value={item.itemName} onChange={(e) => handleItemChange(index, e)} placeholder="Item Name" />
                        </div>
                        <div className="grid gap-2 col-span-6 md:col-span-3">
                            <Label htmlFor={`item-code-${index}`}>Item Code</Label>
                            <Input id={`item-code-${index}`} name="itemCode" value={item.itemCode} onChange={(e) => handleItemChange(index, e)} placeholder="Code" />
                        </div>
                        <div className="grid gap-2 col-span-6 md:col-span-2">
                            <Label htmlFor={`quantity-${index}`}>Quantity</Label>
                            <Input id={`quantity-${index}`} name="quantity" type="number" value={item.quantity} onChange={(e) => handleItemChange(index, e)} placeholder="1" />
                        </div>
                        <div className="grid gap-2 col-span-6 md:col-span-2">
                            <Label htmlFor={`price-${index}`}>Price/Unit</Label>
                            <Input id={`price-${index}`} name="price" type="number" value={item.price} onChange={(e) => handleItemChange(index, e)} placeholder="0.00" />
                        </div>
                        <div className="col-span-12 md:col-span-1 flex justify-end md:justify-center">
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(index)} className="text-red-500 hover:bg-red-100">
                                <Trash2 className="h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
            <Button variant="outline" onClick={handleAddItem} className="mt-4">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Item
            </Button>
          </div>

        </CardContent>
        <CardFooter className="flex justify-end">
          <Button size="lg" className="shadow-lg">Save Invoice</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
