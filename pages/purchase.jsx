'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus, List, ShoppingCart, History, FileText, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';


const purchaseActions = [
  { label: 'Add New Purchase', icon: ShoppingCart, path: '/add-purchase' },
  { label: 'Purchase History', icon: History, path: '/purchase-history' },
  { label: 'Add New Supplier', icon: UserPlus, path: '/add-supplier' },
  { label: 'Supplier List', icon: List, path: '/supplier-list' },
  { label: 'Activity Log', icon: FileText, path: '/purchase-activity-log' },
];

export default function PurchasePage() {
  const router = useRouter();
  const [recentPurchases, setRecentPurchases] = useState([]);
  const [recentSuppliers, setRecentSuppliers] = useState([]);


  useEffect(() => {
    // Mock data, in a real app this would be fetched
    setRecentPurchases([
        { id: 1, productName: 'Sample Product', quantity: 10, amount: 50.00 }
    ]);
    setRecentSuppliers([
      { id: 1, name: 'Supplier A', mobile: '1234567890' }
    ]);
  }, []);

  const handleActionClick = (path) => {
    if (path) {
      router.push(path);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
       <div className="w-full max-w-4xl grid gap-8">
        <Card className="w-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl text-center flex-grow font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    Purchase & Supplier
                </CardTitle>
                <div className="w-10"></div>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {purchaseActions.map((action, index) => (
              <Button
                key={action.label}
                onClick={() => handleActionClick(action.path)}
                variant="outline"
                className="w-full h-24 text-lg font-semibold shadow-lg rounded-lg bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm text-purple-700 dark:text-purple-300 hover:bg-white/70 hover:text-purple-900 dark:hover:bg-zinc-900/80 dark:hover:text-purple-200 border-white/30 flex items-center justify-start px-6 space-x-4 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <action.icon className="h-8 w-8" />
                <span>{action.label}</span>
              </Button>
            ))}
          </CardContent>
        </Card>
        
        <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '300ms'}}>
                <CardHeader>
                    <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Purchases</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentPurchases.map(p => (
                                <TableRow key={p.id}>
                                    <TableCell>{p.productName} (x{p.quantity})</TableCell>
                                    <TableCell>₹{p.amount.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                             {recentPurchases.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan="2" className="p-8 text-center text-muted-foreground">
                                        No recent purchases.
                                    </TableCell>
                                </TableRow>
                             )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '400ms'}}>
                <CardHeader>
                    <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Suppliers</CardTitle>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Mobile</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentSuppliers.map(s => (
                                <TableRow key={s.id}>
                                    <TableCell>{s.name}</TableCell>
                                    <TableCell>{s.mobile}</TableCell>
                                </TableRow>
                            ))}
                            {recentSuppliers.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan="2" className="p-8 text-center text-muted-foreground">
                                        No recent suppliers.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
