'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Info, Search, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from '@/components/ui/input';

const journalEntries = [
    { date: '2024-01-01', type: 'Invoice', from: 'Customer A', to: 'Sales', amount: 1000.00 },
    { date: '2024-01-01', type: 'GST', from: 'Customer A', to: 'GST Payable', amount: 180.00 },
    { date: '2024-01-02', type: 'Purchase', from: 'Purchases', to: 'Supplier X', amount: 500.00 },
    { date: '2024-01-03', type: 'Expense', from: 'Rent', to: 'Bank', amount: 2000.00 },
    { date: '2024-01-05', type: 'Payment', from: 'Bank', to: 'Customer A', amount: 1180.00 },
];

export default function AccountingJournalPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
           <div className="relative flex items-center justify-center">
                <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.back()}>
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <div className="text-center">
                    <CardTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                        Accounting Journal
                    </CardTitle>
                    <CardDescription className="flex items-center justify-center gap-2 mt-1">
                        Read-only, auto-generated log of all transactions.
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem>Automatically generated for accounting & CA use.</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            <div className="flex justify-between items-center mb-4">
                <div className="relative w-full max-w-sm">
                    <Input placeholder="Search entries..." className="pl-10" />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
                <Button variant="outline">
                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                    Export as Excel
                </Button>
            </div>
            <div className="border rounded-lg overflow-hidden bg-white/30">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>From Account</TableHead>
                    <TableHead>To Account</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {journalEntries.map((entry, index) => (
                    <TableRow key={index}>
                      <TableCell>{entry.date}</TableCell>
                      <TableCell>{entry.type}</TableCell>
                      <TableCell>{entry.from}</TableCell>
                      <TableCell>{entry.to}</TableCell>
                      <TableCell className="text-right font-mono">₹{entry.amount.toFixed(2)}</TableCell>
                  </TableRow>
                  ))}
                  {journalEntries.length === 0 && (
                     <TableRow>
                        <TableCell colSpan="5" className="p-8 text-center text-muted-foreground">
                           No accounting entries found. Transactions will appear here automatically.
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
