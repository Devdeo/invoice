'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus, List, ShoppingCart, History, FileText } from 'lucide-react';
import { useRouter } from 'next/router';

const purchaseActions = [
  { label: 'Add New Supplier', icon: UserPlus, path: '/add-supplier' },
  { label: 'Supplier List', icon: List, path: '/supplier-list' },
  { label: 'Add New Purchase', icon: ShoppingCart, path: '/add-purchase' },
  { label: 'Purchase History', icon: History, path: '/purchase-history' },
  { label: 'Activity Log', icon: FileText, path: '/purchase-activity-log' },
];

export default function PurchasePage() {
  const router = useRouter();

  const handleActionClick = (path) => {
    if (path) {
      router.push(path);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 animate-fade-in">
      <Card className="w-full max-w-2xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-3xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Purchase & Supplier
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          {purchaseActions.map((action, index) => (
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
        </CardContent>
      </Card>
    </div>
  );
}
