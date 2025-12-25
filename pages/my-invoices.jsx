'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, ArrowLeft, Search, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/router';
import { Input } from '@/components/ui/input';

export default function MyInvoicesPage() {
  const router = useRouter();
  const [invoices, setInvoices] = useState([]);
  
  useEffect(() => {
    // Generate data on client to avoid hydration issues
    setInvoices([
        { id: 'INV-001', customerName: 'Sample Customer', amount: 150.00, date: new Date().toISOString().split('T')[0], status: 'Paid' }
    ]);
  }, []);

  const handleRemoveInvoice = (e, id) => {
    e.stopPropagation(); // Prevent row click from firing
    setInvoices(invoices.filter(p => p.id !== id));
  };

  const handleViewInvoice = () => {
    router.push('/invoice-template');
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg">
        <CardHeader>
           <div className="flex items-center justify-between">
                <Button variant="ghost" size="icon" className="mr-4" onClick={() => router.back()}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <CardTitle className="text-3xl flex-grow text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                    My Invoices
                </CardTitle>
                 <div className="w-10"></div>
            </div>
        </CardHeader>
        <CardContent>
            <div className="flex justify-between items-center mb-4">
                <div className="relative w-full max-w-sm">
                    <Input placeholder="Search invoices..." className="pl-10" />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
                <Button variant="outline">
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export as Excel
                </Button>
            </div>
            <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice #</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id} onClick={handleViewInvoice} className="cursor-pointer hover:bg-muted/50">
                        <TableCell className="font-medium">{invoice.id}</TableCell>
                        <TableCell>{invoice.customerName}</TableCell>
                        <TableCell>{new Date(invoice.date).toLocaleDateString()}</TableCell>
                        <TableCell>₹{invoice.amount.toFixed(2)}</TableCell>
                        <TableCell>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${invoice.status === 'Paid' ? 'bg-green-200 text-green-900 dark:bg-green-800/50 dark:text-green-200' : 'bg-yellow-200 text-yellow-900 dark:bg-yellow-800/50 dark:text-yellow-200'}`}>
                                {invoice.status}
                            </span>
                        </TableCell>
                        <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={(e) => handleRemoveInvoice(e, invoice.id)} className="text-red-500 hover:bg-red-100">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </TableCell>
                    </TableRow>
                  ))}
                  {invoices.length === 0 && (
                     <TableRow>
                        <TableCell colSpan="6" className="p-8 text-center text-muted-foreground">
                            No invoices created yet. Create your first one to see it here.
                        </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
