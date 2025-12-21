'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, UserPlus, FileText, Users, Pencil, Trash2 } from 'lucide-react';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([
    { id: 1, name: 'John Doe', mobile: '1234567890', role: 'billing' }
  ]);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    mobile: '',
    role: 'billing',
    pin: '',
  });
  const [logEntries, setLogEntries] = useState([]);

  useEffect(() => {
    // Generate timestamps on the client-side to avoid hydration mismatch
    setLogEntries([
        {
            timestamp: new Date().toLocaleString(),
            employee: 'John Doe',
            action: 'Created Invoice',
            details: '#INV-00123',
        },
        {
            timestamp: new Date(Date.now() - 3600000).toLocaleString(),
            employee: 'Jane Smith',
            action: 'Updated Inventory',
            details: 'Product: Sample Product',
        }
    ]);
  }, []);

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
      });
    }
  };

  const handleRemoveEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };


  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-6xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-3xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Manage Employees / Staff
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-12">
          
          <div className="animate-fade-in-down">
            <h3 className="text-xl font-semibold mb-4 text-purple-800 flex items-center"><UserPlus className="mr-2 h-6 w-6" />Add New Employee</h3>
            <div className="p-6 rounded-lg border bg-white/30">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="employee-name">Employee Name</Label>
                  <Input id="employee-name" name="name" value={newEmployee.name} onChange={handleInputChange} placeholder="Enter name" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="mobile-number">Mobile Number</Label>
                  <Input id="mobile-number" name="mobile" type="tel" value={newEmployee.mobile} onChange={handleInputChange} placeholder="Enter mobile number" />
                </div>
                <div className="grid gap-2">
                  <Label>Role</Label>
                  <RadioGroup name="role" value={newEmployee.role} onValueChange={(v) => handleRadioChange('role', v)} className="flex items-center space-x-4 pt-2">
                    <div className="flex items-center space-x-2"><RadioGroupItem value="billing" id="role-billing" /><Label htmlFor="role-billing">Billing</Label></div>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="helper" id="role-helper" /><Label htmlFor="role-helper">Helper</Label></div>
                  </RadioGroup>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="login-pin">Login PIN (4-digit)</Label>
                  <Input id="login-pin" name="pin" type="password" value={newEmployee.pin} onChange={handleInputChange} placeholder="Enter PIN" maxLength="4"/>
                </div>
              </div>
              <div className="flex justify-end mt-4">
                <Button onClick={handleAddEmployee}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Employee
                </Button>
              </div>
            </div>
          </div>

          <div className="animate-fade-in-up">
            <h3 className="text-xl font-semibold mb-4 text-purple-800 flex items-center"><Users className="mr-2 h-6 w-6" />Employee List</h3>
             <div className="border rounded-lg overflow-hidden bg-white/30">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Mobile</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Attendance</TableHead>
                    <TableHead>Salary</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell className="font-medium">{employee.name}</TableCell>
                      <TableCell>{employee.mobile}</TableCell>
                      <TableCell className="capitalize">{employee.role}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">Mark</Button>
                      </TableCell>
                       <TableCell>
                        <Button variant="outline" size="sm">Pay</Button>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="text-blue-500 hover:bg-blue-100">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveEmployee(employee.id)} className="text-red-500 hover:bg-red-100">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                  </TableRow>
                  ))}
                </TableBody>
              </Table>
               {employees.length === 0 && (
                 <div className="p-8 text-center text-muted-foreground">
                    No employees added yet. Use the form above to add your first employee.
                 </div>
                )}
            </div>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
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
                  {logEntries.map((log, index) => (
                    <TableRow key={index}>
                      <TableCell>{log.timestamp}</TableCell>
                      <TableCell>{log.employee}</TableCell>
                      <TableCell>{log.action}</TableCell>
                      <TableCell>{log.details}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {logEntries.length === 0 && (
                 <div className="p-8 text-center text-muted-foreground">
                    Employee activities, like creating an invoice, will appear here.
                 </div>
              )}
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
