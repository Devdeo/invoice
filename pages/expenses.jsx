'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Trash2 } from 'lucide-react';

const expenseTypes = ['Rent', 'Light bill', 'Tea', 'Petrol'];

export default function ExpensesPage() {
    const [expenses, setExpenses] = useState([]);
    const [newExpense, setNewExpense] = useState({
        name: '',
        date: '',
        amount: '',
        paymentMode: 'Cash',
        notes: '',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewExpense({ ...newExpense, [name]: value });
    };

    const handleSelectChange = (name, value) => {
        setNewExpense({ ...newExpense, [name]: value });
    };

     const handleRadioChange = (name, value) => {
        setNewExpense({ ...newExpense, [name]: value });
    };

    const handleAddExpense = () => {
        if (newExpense.name && newExpense.date && newExpense.amount) {
            setExpenses([...expenses, { ...newExpense, id: Date.now() }]);
            setNewExpense({ name: '', date: '', amount: '', paymentMode: 'Cash', notes: '' });
        }
    };
    
    const handleRemoveExpense = (id) => {
        setExpenses(expenses.filter((exp) => exp.id !== id));
    };

    return (
        <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
            <Card className="w-full max-w-4xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-3xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                        Manage Expenses
                    </CardTitle>
                </CardHeader>
                <CardContent className="grid gap-8">
                    <div className="animate-fade-in-down">
                        <h3 className="text-lg font-semibold mb-4 text-purple-800 dark:text-purple-300">Add New Expense</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-lg border bg-white/30 dark:bg-zinc-800/30">
                            <div className="grid gap-2">
                                <Label htmlFor="expense-name">Expense Name</Label>
                                <Select onValueChange={(v) => handleSelectChange('name', v)} value={newExpense.name}>
                                    <SelectTrigger id="expense-name">
                                        <SelectValue placeholder="Select an expense type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {expenseTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="date">Date</Label>
                                <Input id="date" name="date" type="date" value={newExpense.date} onChange={handleInputChange} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="amount">Amount</Label>
                                <Input id="amount" name="amount" type="number" value={newExpense.amount} onChange={handleInputChange} placeholder="0.00" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Payment Mode</Label>
                                <RadioGroup name="paymentMode" value={newExpense.paymentMode} onValueChange={(v) => handleRadioChange('paymentMode', v)} className="flex items-center space-x-4 pt-2">
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="Cash" id="mode-cash" /><Label htmlFor="mode-cash">Cash</Label></div>
                                    <div className="flex items-center space-x-2"><RadioGroupItem value="UPI" id="mode-upi" /><Label htmlFor="mode-upi">UPI</Label></div>
                                </RadioGroup>
                            </div>
                            <div className="grid gap-2 md:col-span-2">
                                <Label htmlFor="notes">Notes (Optional)</Label>
                                <Input id="notes" name="notes" value={newExpense.notes} onChange={handleInputChange} placeholder="Any additional details" />
                            </div>
                        </div>
                        <div className="flex justify-end mt-4">
                            <Button onClick={handleAddExpense}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Expense
                            </Button>
                        </div>
                    </div>

                    <div className="animate-fade-in-up">
                        <h3 className="text-lg font-semibold mb-4 text-purple-800 dark:text-purple-300">Expense List</h3>
                        <div className="border rounded-lg overflow-hidden bg-white/30 dark:bg-zinc-800/30">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Expense Name</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Payment Mode</TableHead>
                                        <TableHead>Notes</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {expenses.length > 0 ? (
                                        expenses.map((expense) => (
                                            <TableRow key={expense.id} className="animate-fade-in" style={{animationDelay: `${expense.id % 10 * 100}ms`}}>
                                                <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                                                <TableCell className="font-medium">{expense.name}</TableCell>
                                                <TableCell>${parseFloat(expense.amount).toFixed(2)}</TableCell>
                                                <TableCell>{expense.paymentMode}</TableCell>
                                                <TableCell>{expense.notes}</TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveExpense(expense.id)} className="text-red-500 hover:bg-red-100">
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                       <TableRow>
                                            <TableCell colSpan="6" className="p-8 text-center text-muted-foreground">
                                                No expenses recorded yet.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
