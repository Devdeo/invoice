'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Download, Share2, FileSpreadsheet } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ReportsPage() {
    const [reportType, setReportType] = useState('daily');
    const [customDates, setCustomDates] = useState({ from: '', to: '' });

    const handleDateChange = (e) => {
        setCustomDates({ ...customDates, [e.target.name]: e.target.value });
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <Card className="w-full max-w-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-3xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                        Sales Reports
                    </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-8">
                    <div className="animate-fade-in-down">
                        <Label className="text-lg font-semibold text-purple-800 dark:text-purple-300">Select Report Type</Label>
                        <RadioGroup value={reportType} onValueChange={setReportType} className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div>
                                <RadioGroupItem value="daily" id="daily" className="sr-only" />
                                <Label
                                    htmlFor="daily"
                                    className={`flex flex-col items-center justify-center rounded-md border-2 p-4 text-center cursor-pointer h-full ${
                                        reportType === 'daily' ? 'border-purple-500 bg-purple-100 dark:bg-purple-900/50 text-purple-900 dark:text-purple-200' : 'border-gray-200 dark:border-zinc-700'
                                    }`}
                                >
                                    <span className="text-lg font-semibold">Daily Sales</span>
                                </Label>
                            </div>
                             <div>
                                <RadioGroupItem value="monthly" id="monthly" className="sr-only" />
                                <Label
                                    htmlFor="monthly"
                                    className={`flex flex-col items-center justify-center rounded-md border-2 p-4 text-center cursor-pointer h-full ${
                                        reportType === 'monthly' ? 'border-purple-500 bg-purple-100 dark:bg-purple-900/50 text-purple-900 dark:text-purple-200' : 'border-gray-200 dark:border-zinc-700'
                                    }`}
                                >
                                    <span className="text-lg font-semibold">Monthly Sales</span>
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="custom" id="custom" className="sr-only" />
                                <Label
                                    htmlFor="custom"
                                    className={`flex flex-col items-center justify-center rounded-md border-2 p-4 text-center cursor-pointer h-full ${
                                        reportType === 'custom' ? 'border-purple-500 bg-purple-100 dark:bg-purple-900/50 text-purple-900 dark:text-purple-200' : 'border-gray-200 dark:border-zinc-700'
                                    }`}
                                >
                                    <span className="text-lg font-semibold">Custom Range</span>
                                </Label>
                            </div>
                        </RadioGroup>
                    </div>

                     {reportType === 'custom' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                            <div className="grid gap-2">
                                <Label htmlFor="from-date">From</Label>
                                <Input id="from-date" name="from" type="date" value={customDates.from} onChange={handleDateChange} className="bg-white/50 dark:bg-zinc-800/50" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="to-date">To</Label>
                                <Input id="to-date" name="to" type="date" value={customDates.to} onChange={handleDateChange} className="bg-white/50 dark:bg-zinc-800/50" />
                            </div>
                        </div>
                    )}

                    <div className="animate-fade-in-up">
                        {/* Placeholder for report content */}
                        <div className="p-8 border rounded-lg bg-white/30 dark:bg-zinc-800/30 text-center">
                            <h4 className="text-xl font-semibold capitalize text-purple-900 dark:text-purple-200">
                                {reportType === 'custom' ? 
                                `Custom Report ${customDates.from && customDates.to ? `(${customDates.from} to ${customDates.to})` : ''}` 
                                : `${reportType} Sales Report`}
                            </h4>
                            <p className="text-muted-foreground mt-2">Report data will be displayed here.</p>
                        </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{animationDelay: '200ms'}}>
                        <Button size="lg" className="w-full sm:w-auto">
                            <Download className="mr-2 h-5 w-5" />
                            Download PDF
                        </Button>
                         <Button size="lg" variant="outline" className="w-full sm:w-auto">
                           <FileSpreadsheet className="mr-2 h-5 w-5" />
                            Export as Excel
                        </Button>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto">
                           <Share2 className="mr-2 h-5 w-5" />
                            Share on WhatsApp
                        </Button>
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
