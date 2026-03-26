import React, { useState } from 'react';
import { Info, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const EquityRewards = () => {
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  // Conversion rate: 1 USD = 83 INR (approximate)
  const rate = 83;

  const data = {
    base: { label: 'Base salary', percentage: 92, value: 2300000, color: 'bg-emerald-500' },
    variable: { label: 'Target variable pay', percentage: 5, value: 125000, color: 'bg-orange-500' },
    equity: { label: 'Equity', percentage: 4, value: 100000, color: 'bg-purple-500' },
  };

  const totalValue = data.base.value + data.variable.value + data.equity.value;

  const formatValue = (val: number) => {
    const adjustedVal = currency === 'INR' ? val : val / rate;
    const locale = currency === 'INR' ? 'en-IN' : 'en-US';
    const symbol = currency === 'INR' ? '₹' : '$';
    
    return symbol + ' ' + adjustedVal.toLocaleString(locale, {
      maximumFractionDigits: 0,
    });
  };

  // The sum is 101% as per prompt, we normalize for the visual chart to 100%
  const totalPercentage = 92 + 5 + 4;
  const donutSegments = [
    { percentage: (92 / totalPercentage) * 100, color: '#10b981' }, // emerald-500
    { percentage: (5 / totalPercentage) * 100, color: '#f97316' },  // orange-500
    { percentage: (4 / totalPercentage) * 100, color: '#a855f7' },  // purple-500
  ];

  // SVG calculations for donut
  let cumulativePercentage = 0;
  const radius = 35;
  const strokeWidth = 10;
  const center = 50;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto pb-12">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Your Total Rewards at equityflo.ai</h1>
          <div className="mt-1 flex flex-col sm:flex-row sm:items-center gap-2 text-muted-foreground text-sm">
            <span className="font-semibold text-foreground">Saksham Kushwaha</span>
            <span className="hidden sm:inline opacity-50">•</span>
            <span>Software Development II , Pune, MH, IND</span>
          </div>
        </div>

        <div className="flex bg-muted p-1 rounded-lg border border-border">
          <button
            onClick={() => setCurrency('INR')}
            className={cn(
              "px-4 py-1.5 text-xs font-bold rounded-md transition-all",
              currency === 'INR' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            ₹ INR
          </button>
          <button
            onClick={() => setCurrency('USD')}
            className={cn(
              "px-4 py-1.5 text-xs font-bold rounded-md transition-all",
              currency === 'USD' ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            $ USD
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Visual Breakdown (Donut Chart) */}
        <div className="lg:col-span-5 bg-card rounded-2xl p-10 border border-border flex flex-col items-center justify-center relative">
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-8 text-center">Reward Composition</h3>
          <div className="relative w-64 h-64">
            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              {donutSegments.map((segment, i) => {
                const strokeDasharray = `${(segment.percentage * circumference) / 100} ${circumference}`;
                const strokeDashoffset = - (cumulativePercentage * circumference) / 100;
                cumulativePercentage += segment.percentage;
                return (
                  <circle
                    key={i}
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="transparent"
                    stroke={segment.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-1000 ease-out"
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Total Rewards</span>
              <span className="text-2xl font-black text-foreground">{formatValue(totalValue)}</span>
            </div>
          </div>
          
          <div className="mt-10 grid grid-cols-3 gap-4 w-full">
            {Object.values(data).map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className={cn("w-2 h-2 rounded-full mb-2", item.color)} />
                <span className="text-[10px] font-bold text-foreground mb-0.5">{item.percentage}%</span>
                <span className="text-[9px] text-muted-foreground uppercase font-medium">{item.label.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Compensation Table */}
        <div className="lg:col-span-7 bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Detailed Breakdown</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Compensation type</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground text-center">% of total</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground text-right">Value per year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {Object.values(data).map((item, idx) => (
                  <tr key={idx} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-2 h-2 rounded-full", item.color)} />
                        <div>
                          <div className="text-sm font-bold text-foreground flex items-center gap-2">
                            {item.label}
                            {item.label === 'Equity' && (
                              <a href="#" className="text-purple-500 text-[10px] font-medium flex items-center gap-0.5 hover:underline">
                                Learn more <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className="text-sm font-medium text-foreground">{item.percentage}%</span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <span className="text-sm font-black text-foreground">{formatValue(item.value)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-muted/50 border-t border-border">
                  <td className="px-6 py-4 text-sm font-black text-foreground">Total rewards</td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm font-black text-foreground">101%</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-lg font-black text-primary">{formatValue(totalValue)}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="p-6 bg-muted/20 border-t border-border flex items-start gap-3">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Compensation values are approximate and based on your current role and performance metrics. Equity values are calculated based on the latest company valuation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquityRewards;
