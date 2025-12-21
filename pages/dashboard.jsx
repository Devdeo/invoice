'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { FilePlus2, History, Users, BarChart2, Settings, Archive, Mic, FileText, Briefcase, CreditCard, ShoppingCart, Landmark, LifeBuoy, List, ChevronDown, PlusCircle } from 'lucide-react';
import { useRouter } from 'next/router';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const dashboardActions = [
  { label: 'Invoices', icon: FilePlus2, path: '/invoices' },
  { label: 'Inventory', icon: Archive, path: '/inventory' },
  { label: 'Reports', icon: FileText, path: '/reports' },
  { label: 'Employees / Staff', icon: Briefcase, path: '/employees' },
  { label: 'Expenses', icon: CreditCard, path: '/expenses' },
  { label: 'Purchase / Supplier', icon: ShoppingCart, path: '/purchase' },
  { label: 'GST Filing', icon: Landmark, path: '/gst-filing' },
  { label: 'Analytics', icon: BarChart2, path: '/analytics' },
  { label: 'Settings', icon: Settings, path: '/settings' },
  { label: 'Help / Support', icon: LifeBuoy, path: '/help' },
];

export default function DashboardPage() {
  const [isListening, setIsListening] = useState(false);
  const router = useRouter();
  const [businesses, setBusinesses] = useState([]);
  const [currentBusiness, setCurrentBusiness] = useState(null);

  useEffect(() => {
    const storedBusinesses = JSON.parse(localStorage.getItem('businesses') || '[]');
    const currentBusinessId = localStorage.getItem('currentBusinessId');
    setBusinesses(storedBusinesses);
    
    if (currentBusinessId && storedBusinesses.length > 0) {
      const activeBusiness = storedBusinesses.find(b => b.id === currentBusinessId);
      setCurrentBusiness(activeBusiness || storedBusinesses[0]);
    } else if (storedBusinesses.length > 0) {
      setCurrentBusiness(storedBusinesses[0]);
      localStorage.setItem('currentBusinessId', storedBusinesses[0].id);
    }
  }, []);

  const handleActionClick = (path) => {
    if (path) {
      router.push(path);
    }
  };

  const handleBusinessSelect = (businessId) => {
    const selected = businesses.find(b => b.id === businessId);
    if(selected) {
        setCurrentBusiness(selected);
        localStorage.setItem('currentBusinessId', selected.id);
    }
  };

  const handleAddNewBusiness = () => {
    router.push('/business-details');
  };

  return (
    <div className="relative min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <header className="py-4 mb-8 text-center">
        {currentBusiness ? (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex flex-col items-center h-auto py-2 max-w-full">
                        <div className="flex items-center max-w-full">
                            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight truncate">
                                {currentBusiness.name}
                            </h1>
                            <ChevronDown className="h-6 w-6 ml-2 text-muted-foreground flex-shrink-0" />
                        </div>
                        <p className="text-muted-foreground truncate max-w-full">{currentBusiness.address}</p>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64">
                    <DropdownMenuLabel>Select a Business</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {businesses.map(business => (
                        <DropdownMenuItem key={business.id} onSelect={() => handleBusinessSelect(business.id)}>
                            {business.name}
                        </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={handleAddNewBusiness}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Business
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ) : (
             <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
                Dashboard
            </h1>
        )}
      </header>
      <main className="max-w-2xl mx-auto">
        <div className="grid grid-cols-1 gap-6">
          {dashboardActions.map((action, index) => (
            <Button
              key={action.label}
              onClick={() => handleActionClick(action.path)}
              className="w-full h-24 text-xl font-semibold shadow-lg rounded-lg bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm text-purple-700 dark:text-purple-300 hover:bg-white/70 hover:text-purple-900 dark:hover:bg-zinc-900/80 dark:hover:text-purple-200 border border-white/30 flex items-center justify-start px-8 space-x-6 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <action.icon className="h-8 w-8" />
              <span>{action.label}</span>
            </Button>
          ))}
        </div>
      </main>
      <Button
        size="icon"
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-purple-600 text-white shadow-2xl hover:bg-purple-700 animate-fade-in" style={{animationDelay: '500ms'}}
        onClick={() => setIsListening(true)}
      >
        <Mic className="h-8 w-8" />
        <span className="sr-only">AI Assistant</span>
      </Button>

      {isListening && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in"
          onClick={() => setIsListening(false)}
        >
          <div 
            className="bg-white/50 dark:bg-zinc-900/50 p-8 rounded-2xl shadow-2xl flex flex-col items-center gap-4 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-center justify-center h-24 w-24">
              <div className="absolute h-full w-full bg-purple-300 rounded-full animate-ping opacity-75"></div>
              <div className="relative h-20 w-20 bg-purple-500 rounded-full flex items-center justify-center">
                <Mic className="h-10 w-10 text-white" />
              </div>
            </div>
            <p className="text-lg font-medium text-purple-900 dark:text-purple-200">Listening...</p>
          </div>
        </div>
      )}
    </div>
  );
}
