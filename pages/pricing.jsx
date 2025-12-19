import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    features: [
      '5 feature lines',
      'Basic Support',
      'Limited Access',
    ],
    lines: 5,
  },
  {
    name: 'Paid',
    price: '$29',
    features: [
      '7 feature lines',
      'Priority Support',
      'Full Access',
      'Advanced Analytics'
    ],
    lines: 7,
    popular: true,
  },
  {
    name: 'High Paid',
    price: '$99',
    features: [
      '11 feature lines',
      '24/7 Support',
      'Full Access',
      'Advanced Analytics',
      'Dedicated Account Manager'
    ],
    lines: 11,
  },
];

export default function PricingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 p-8">
       <header className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800 tracking-tight">
          Choose Your Plan
        </h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Select the perfect plan that fits your business needs. You can always upgrade or downgrade later.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {pricingPlans.map((plan) => (
          <Card key={plan.name} className={`bg-white/50 backdrop-blur-sm border-2 ${plan.popular ? 'border-purple-500 shadow-purple-400/50' : 'border-transparent'} shadow-lg rounded-xl flex flex-col`}>
            {plan.popular && (
              <div className="bg-purple-600 text-white text-xs font-bold text-center py-1 rounded-t-lg">MOST POPULAR</div>
            )}
            <CardHeader className="items-center">
              <CardTitle className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-800">
                {plan.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {[...Array(plan.lines)].map((_, i) => (
                  <li key={i} className="flex items-center">
                    <Check className="h-5 w-5 text-green-500 mr-3" />
                    <span className="text-muted-foreground">{`Feature line ${i + 1}`}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button size="lg" className="w-full shadow-lg">
                Select Plan
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
