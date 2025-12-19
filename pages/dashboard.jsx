
import { Button } from '@/components/ui/button';
import { FilePlus2, History, Users, BarChart2, Settings, Archive, Mic } from 'lucide-react';

const dashboardActions = [
  { label: 'Create New Invoice', icon: FilePlus2 },
  { label: 'My Invoices', icon: History },
  { label: 'Inventory', icon: Archive },
  { label: 'Clients', icon: Users },
  { label: 'Analytics', icon: BarChart2 },
  { label: 'Settings', icon: Settings },
];

export default function DashboardPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 p-4 sm:p-6 md:p-8">
      <header className="py-4 mb-8">
        <h1 className="text-4xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
          Dashboard
        </h1>
      </header>
      <main className="max-w-2xl mx-auto">
        <div className="grid grid-cols-1 gap-6">
          {dashboardActions.map((action) => (
            <Button
              key={action.label}
              className="w-full h-24 text-xl font-semibold shadow-lg rounded-lg bg-white/50 backdrop-blur-sm text-purple-700 hover:bg-white/70 hover:text-purple-900 border border-white/30 flex items-center justify-start px-8 space-x-6"
            >
              <action.icon className="h-8 w-8" />
              <span>{action.label}</span>
            </Button>
          ))}
        </div>
      </main>
      <Button
        size="icon"
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-purple-600 text-white shadow-2xl hover:bg-purple-700"
      >
        <Mic className="h-8 w-8" />
        <span className="sr-only">AI Assistant</span>
      </Button>
    </div>
  );
}
