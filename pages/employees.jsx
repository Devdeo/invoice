'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, UserPlus, FileText } from 'lucide-react';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    mobile: '',
    role: 'billing',
    pin: '',
    attendance: 'present',
    salaryType: 'monthly',
    commission: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee({ ...newEmployee, [name]: value });
  };

  const handleRadioChange = (name, value) => {
    setNewEmployee({ ...newEmployee, [name]: value });
  };
  
  const handleAddEmployee = () => {
    if (newEmployee.name && newEmployee.mobile && newEmployee.pin) {
      setEmployees([...employees, { ...newEmployee, id: Date.now() }]);
      // Reset form
      setNewEmployee({
        name: '',
        mobile: '',
        role: 'billing',
        pin: '',
        attendance: 'present',
        salaryType: 'monthly',
        commission: '',
      });
    }
  };


  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-5xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-3xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Manage Employees / Staff
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-8">
          <div className="animate-fade-in-down">
            <h3 className="text-xl font-semibold mb-4 text-purple-800 flex items-center"><UserPlus className="mr-2 h-6 w-6" />Add New Employee</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 rounded-lg border bg-white/30">
              <div className="grid gap-2">
                <Label htmlFor="employee-name">Employee Name</Label>
                <Input id="employee-name" name="name" value={newEmployee.name} onChange={handleInputChange} placeholder="Enter name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mobile-number">Mobile Number</Label>
                <Input id="mobile-number" name="mobile" type="tel" value={newEmployee.mobile} onChange={handleInputChange} placeholder="Enter mobile number" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="login-pin">Login PIN / Access Level</Label>
                <Input id="login-pin" name="pin" type="password" value={newEmployee.pin} onChange={handleInputChange} placeholder="Enter 4-digit PIN" />
              </div>
               <div className="grid gap-2">
                <Label>Role</Label>
                <RadioGroup name="role" value={newEmployee.role} onValueChange={(v) => handleRadioChange('role', v)} className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2"><RadioGroupItem value="billing" id="role-billing" /><Label htmlFor="role-billing">Billing</Label></div>
                  <div className="flex items-center space-x-2"><RadioGroupItem value="helper" id="role-helper" /><Label htmlFor="role-helper">Helper</Label></div>
                </RadioGroup>
              </div>
               <div className="grid gap-2">
                <Label>Attendance</Label>
                <RadioGroup name="attendance" value={newEmployee.attendance} onValueChange={(v) => handleRadioChange('attendance', v)} className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2"><RadioGroupItem value="present" id="att-present" /><Label htmlFor="att-present">Present</Label></div>
                  <div className="flex items-center space-x-2"><RadioGroupItem value="absent" id="att-absent" /><Label htmlFor="att-absent">Absent</Label></div>
                </RadioGroup>
              </div>
               <div className="grid gap-2">
                <Label>Salary</Label>
                <RadioGroup name="salaryType" value={newEmployee.salaryType} onValueChange={(v) => handleRadioChange('salaryType', v)} className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2"><RadioGroupItem value="monthly" id="salary-monthly" /><Label htmlFor="salary-monthly">Monthly</Label></div>
                  <div className="flex items-center space-x-2"><RadioGroupItem value="daily" id="salary-daily" /><Label htmlFor="salary-daily">Daily</Label></div>
                </RadioGroup>
              </div>
               <div className="grid gap-2">
                <Label htmlFor="commission">Commission (%) <span className="text-muted-foreground">(Optional)</span></Label>
                <Input id="commission" name="commission" type="number" value={newEmployee.commission} onChange={handleInputChange} placeholder="e.g., 5" />
              </div>
              <div className="md:col-span-2 lg:col-span-3 flex justify-end">
                <Button onClick={handleAddEmployee} className="mt-4">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Employee
                </Button>
              </div>
            </div>
          </div>

          <div className="animate-fade-in-up">
            <h3 className="text-xl font-semibold mb-4 text-purple-800 flex items-center"><FileText className="mr-2 h-6 w-6" />Activity Log</h3>
            <div className="border rounded-lg overflow-hidden bg-white/30">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Employee</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {/* Example Log Entry. This would be dynamically populated. */}
                  <TableRow>
                    <TableCell>{new Date().toLocaleString()}</TableCell>
                    <TableCell>John Doe</TableCell>
                    <TableCell>Created Invoice</TableCell>
                    <TableCell>#INV-00123</TableCell>
                  </TableRow>
                   <TableRow>
                    <TableCell>{new Date(Date.now() - 3600000).toLocaleString()}</TableCell>
                    <TableCell>Jane Smith</TableCell>
                    <TableCell>Updated Inventory</TableCell>
                    <TableCell>Product: Sample Product</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
               {employees.length === 0 && (
                 <div className="p-8 text-center text-muted-foreground">
                    No activity logs to display. Employee activities will appear here.
                 </div>
                )}
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
