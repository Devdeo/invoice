'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Search, FileSpreadsheet } from 'lucide-react';
import { useRouter } from 'next/router';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from '@/components/ui/input';

const gstLedgerEntries = [
    { date: '2024-01-01', description: 'GST on Invoice #12', amount: -180.00, balance: -180.00 },
    { date: '2024-01-02', description: 'GST on Purchase #P001 (Input Credit)', amount: 90.00, balance: -90.00 },
    { date: '2024-01-31', description: 'GST Payment', amount: 90.00, balance: 0.00 },
];


export default function GSTLedgerPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
        <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
            <CardHeader>
                <div className="relative flex items-center justify-center">
                    <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.push('/reports')}>
                        <ArrowLeft className="h-6 w-6" />
                    </Button>
                    <div className="text-center">
                        <CardTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                            Ledgers
                        </CardTitle>
                        <CardDescription className="flex items-center justify-center gap-2 mt-1">
                            Read-only, auto-generated ledgers for all accounts.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="gst" onValueChange={(value) => router.push(`/ledgers/${value}`)}>
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="customer">Customer</TabsTrigger>
                        <TabsTrigger value="supplier">Supplier</TabsTrigger>
                        <TabsTrigger value="cash-bank">Cash/Bank</TabsTrigger>
                        <TabsTrigger value="gst">GST</TabsTrigger>
                    </TabsList>
                    <TabsContent value="gst" className="mt-6">
                        <div className="grid gap-4">
                             <div className="flex justify-end items-center gap-2 mb-4">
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
                                        <TableHead>Description</TableHead>
                                        <TableHead className="text-right">Amount (Payable/Receivable)</TableHead>
                                        <TableHead className="text-right">Balance</TableHead>
                                    </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                    {gstLedgerEntries.map((entry, index) => (
                                        <TableRow key={index}>
                                            <TableCell>{entry.date}</TableCell>
                                            <TableCell>{entry.description}</TableCell>
                                            <TableCell className={`text-right font-mono ${entry.amount >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                                {entry.amount > 0 ? '+' : ''}{entry.amount.toFixed(2)}
                                            </TableCell>
                                            <TableCell className="text-right font-mono">₹{entry.balance.toFixed(2)}</TableCell>
                                        </TableRow>
                                    ))}
                                    {gstLedgerEntries.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan="4" className="p-8 text-center text-muted-foreground">
                                                No GST transactions recorded.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    </div>
  );
}
