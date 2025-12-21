'use client';
import { useTheme } from 'next-themes';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sun, Moon, Laptop, Building, FileText, Percent, User, LogOut, Upload, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/router';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
        <header className="py-4 mb-8 text-center">
            <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                Settings
            </h1>
            <p className="text-muted-foreground mt-2">Once set, forget</p>
        </header>

      <div className="w-full max-w-2xl grid gap-8">
        {/* Business Settings */}
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Building className="h-6 w-6 text-purple-600"/>
                    <div>
                        <CardTitle className="text-xl">Business Settings</CardTitle>
                        <CardDescription>Update your business profile and branding.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="business-name">Business Name</Label>
                        <Input id="business-name" placeholder="Your Business LLC" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="business-address">Address</Label>
                        <Input id="business-address" placeholder="123 Main St, Anytown" />
                    </div>
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="business-phone">Phone</Label>
                        <Input id="business-phone" type="tel" placeholder="+1 (234) 567-890" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="business-email">Email</Label>
                        <Input id="business-email" type="email" placeholder="contact@yourbusiness.com" />
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label>Logo</Label>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <Upload className="mr-2 h-4 w-4"/>
                        Upload Logo
                    </Button>
                </div>
                <Button className="w-full sm:w-auto self-end">Save Business Settings</Button>
            </CardContent>
        </Card>

         {/* Invoice Settings */}
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <FileText className="h-6 w-6 text-purple-600"/>
                    <div>
                        <CardTitle className="text-xl">Invoice Settings</CardTitle>
                        <CardDescription>Customize your invoices and payment terms.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div className="grid gap-2">
                        <Label htmlFor="invoice-prefix">Invoice Prefix</Label>
                        <Input id="invoice-prefix" defaultValue="INV-" />
                    </div>
                    <div className="grid gap-2">
                        <Label>Default Payment Mode</Label>
                        <RadioGroup defaultValue="cash" className="flex items-center space-x-4 pt-2">
                            <div className="flex items-center space-x-2"><RadioGroupItem value="cash" id="mode-cash" /><Label htmlFor="mode-cash">Cash</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="upi" id="mode-upi" /><Label htmlFor="mode-upi">UPI</Label></div>
                            <div className="flex items-center space-x-2"><RadioGroupItem value="card" id="mode-card" /><Label htmlFor="mode-card">Card</Label></div>
                        </RadioGroup>
                    </div>
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="terms">Terms & Conditions</Label>
                    <Input id="terms" placeholder="e.g., Payment is due within 30 days." />
                </div>
                <Button className="w-full sm:w-auto self-end">Save Invoice Settings</Button>
            </CardContent>
        </Card>
        
        {/* GST Settings */}
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Percent className="h-6 w-6 text-purple-600"/>
                    <div>
                        <CardTitle className="text-xl">GST Settings</CardTitle>
                        <CardDescription>Manage your GST details and rates.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="grid gap-6">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div className="grid gap-2">
                        <Label htmlFor="gstin">GSTIN</Label>
                        <Input id="gstin" placeholder="Enter your 15-digit GSTIN"/>
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="state">State</Label>
                        <Input id="state" placeholder="e.g., Maharashtra"/>
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label>GST Scheme</Label>
                    <RadioGroup defaultValue="regular" className="flex items-center space-x-4 pt-2">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="regular" id="scheme-regular" /><Label htmlFor="scheme-regular">Regular</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="composition" id="scheme-composition" /><Label htmlFor="scheme-composition">Composition</Label></div>
                    </RadioGroup>
                </div>
                 <Button className="w-full sm:w-auto self-end">Save GST Settings</Button>
            </CardContent>
        </Card>

        {/* User/Security Settings */}
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
            <CardHeader>
                 <div className="flex items-center gap-4">
                    <User className="h-6 w-6 text-purple-600"/>
                    <div>
                        <CardTitle className="text-xl">User & Security</CardTitle>
                        <CardDescription>Manage your account and security settings.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="grid gap-4">
                <Button variant="outline" className="w-full justify-between">
                    <span>Change Mobile Number</span>
                    <ChevronRight className="h-4 w-4"/>
                </Button>
                 <Button variant="destructive" className="w-full justify-start">
                    <LogOut className="mr-2 h-4 w-4"/>
                    Logout All Devices
                </Button>
            </CardContent>
        </Card>

        {/* Theme Settings */}
        <Card className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl">Theme</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={theme} onValueChange={setTheme} className="grid gap-4">
              <Label
                htmlFor="light"
                className="flex items-center justify-between p-4 rounded-lg border bg-white/30 dark:bg-zinc-800/30 cursor-pointer hover:bg-white/50 dark:hover:bg-zinc-800/50"
              >
                <div className="flex items-center gap-3">
                  <Sun className="h-5 w-5" />
                  <span>Light</span>
                </div>
                <RadioGroupItem value="light" id="light" />
              </Label>
              <Label
                htmlFor="dark"
                className="flex items-center justify-between p-4 rounded-lg border bg-white/30 dark:bg-zinc-800/30 cursor-pointer hover:bg-white/50 dark:hover:bg-zinc-800/50"
              >
                <div className="flex items-center gap-3">
                  <Moon className="h-5 w-5" />
                  <span>Dark</span>
                </div>
                <RadioGroupItem value="dark" id="dark" />
              </Label>
              <Label
                htmlFor="system"
                className="flex items-center justify-between p-4 rounded-lg border bg-white/30 dark:bg-zinc-800/30 cursor-pointer hover:bg-white/50 dark:hover:bg-zinc-800/50"
              >
                <div className="flex items-center gap-3">
                  <Laptop className="h-5 w-5" />
                  <span>System</span>
                </div>
                <RadioGroupItem value="system" id="system" />
              </Label>
            </RadioGroup>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
