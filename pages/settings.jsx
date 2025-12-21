import { useTheme } from 'next-themes';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 animate-fade-in-down">
      <Card className="w-full max-w-md bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
            Theme Settings
          </CardTitle>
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
  );
}
