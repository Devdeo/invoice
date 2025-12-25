'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FilePlus2, UserPlus, Users, History, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/router';

const invoiceActions = [
  { label: 'Create New Invoice', icon: FilePlus2, path: '/create-invoice' },
  { label: 'My Invoices', icon: History, path: '/my-invoices' },
  { label: 'Add Client', icon: UserPlus, path: '/add-client' },
  { label: 'Client List', icon: Users, path: '/client-list' },
];

export default function InvoicesPage() {
  const router = useRouter();
  const [recentInvoices, setRecentInvoices] = useState([]);
  const [recentClients, setRecentClients] = useState([]);

  useEffect(() => {
    // Mock data for recent entries, in a real app this would come from an API
    setRecentInvoices([
      { id: 'INV-001', customerName: 'Sample Customer', amount: 150.00, date: new Date().toISOString().split('T')[0], status: 'Paid' }
    ]);
    setRecentClients([
      { id: 1, name: 'Sample Client', mobile: '0987654321' }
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
                    Invoices & Clients
                </CardTitle>
                <div className="w-10"></div>
            </div>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {invoiceActions.map((action, index) => (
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
            <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '200ms'}}>
                <CardHeader>
                    <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Invoices</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice #</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentInvoices.map(invoice => (
                                <TableRow key={invoice.id}>
                                    <TableCell>{invoice.id}</TableCell>
                                    <TableCell>{invoice.customerName}</TableCell>
                                    <TableCell>₹{invoice.amount.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                            {recentInvoices.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan="3" className="p-8 text-center text-muted-foreground">
                                        Your recent invoices will appear here.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm rounded-xl shadow-lg animate-fade-in-up" style={{animationDelay: '300ms'}}>
                <CardHeader>
                    <CardTitle className="text-xl text-purple-800 dark:text-purple-300">Recent Clients</CardTitle>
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
                            {recentClients.map(client => (
                                <TableRow key={client.id}>
                                    <TableCell>{client.name}</TableCell>
                                    <TableCell>{client.mobile}</TableCell>
                                </TableRow>
                            ))}
                            {recentClients.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan="2" className="p-8 text-center text-muted-foreground">
                                        Your recent clients will appear here.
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
