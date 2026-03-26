import React, { useState, useEffect } from 'react';
import { TrendingUp, Calendar, Info, Building2 } from 'lucide-react';
import { equityService } from '@/services/equity.service';
import { Badge, ProgressBar } from '@/components/ui/PortfolioComponents';
import GrantModal from '@/components/ui/GrantModal';
import { Grant } from '@/types';

const Portfolio = () => {
  const [selectedGrantId, setSelectedGrantId] = useState<string | null>(null);
  const [grants, setGrants] = useState<Grant[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await equityService.getGrants();
        setGrants(data);
      } catch (error) {
        console.error('Failed to fetch grants:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Mock calculations
  const totalExercised = grants.reduce((acc, g) => acc + g.exercised, 0);
  const totalOptions = grants.reduce((acc, g) => acc + g.originalQuantity, 0);
  const totalVested = 7500; // Mock vested amount
  const currentFMV = 2.75;
  const totalHoldingsValue = totalOptions * currentFMV;

  const vestingSegments = [
    { value: totalExercised, color: "bg-primary", label: "Exercised" },
    { value: totalVested - totalExercised, color: "bg-amber-400", label: "Vesting" },
    { value: totalOptions - totalVested, color: "bg-muted-foreground/20", label: "Yet to Vest" },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center border border-border shrink-0">
            <Building2 className="w-8 h-8 text-muted-foreground" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Company Identity</div>
            <h1 className="text-3xl font-black tracking-tight text-foreground">equityflow.ai</h1>
            <p className="text-muted-foreground text-sm">Portfolio Management & Equity Tracking</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold bg-primary/10 text-primary px-3 py-1.5 rounded-full">
          <TrendingUp className="w-3.5 h-3.5" />
          FMV increased by 15% last quarter
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-card rounded-2xl p-8 border border-border shadow-sm">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Holdings Value</span>
            <Info className="w-3.5 h-3.5" />
          </div>
          <div className="text-4xl font-black tracking-tight text-foreground mb-1">
            ${totalHoldingsValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p className="text-[11px] text-muted-foreground mb-4 font-medium italic">
            Calculated based on equityflow.ai current FMV of $2.75.
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="info" className="normal-case font-medium">Current FMV: ${currentFMV}</Badge>
          </div>
        </div>

        <div className="lg:col-span-2 bg-card rounded-2xl p-8 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Vesting Progress</span>
            <Badge variant="success">75% Vested</Badge>
          </div>
          <ProgressBar segments={vestingSegments} total={totalOptions} />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Option Grants</h2>
          <button className="text-sm font-semibold text-primary hover:underline">View History</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {grants.map((grant) => (
            <div 
              key={grant.id}
              onClick={() => setSelectedGrantId(grant.id)}
              className="group bg-card rounded-2xl p-6 border border-border shadow-sm hover:border-primary/50 hover:shadow-md transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110" />
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{grant.grantId}</div>
                  <div className="text-lg font-bold text-foreground mt-1">{grant.type} Options</div>
                </div>
                <Badge variant={grant.status === 'Vesting' ? 'success' : 'info'}>
                  {grant.status}
                </Badge>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Issue Date</span>
                  <span className="font-semibold text-foreground flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(grant.issueDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Original Quantity</span>
                  <span className="font-bold text-foreground">{grant.originalQuantity.toLocaleString()} shares</span>
                </div>
                <div className="pt-4 border-t border-border flex justify-between items-center">
                  <div className="text-[10px] text-muted-foreground font-bold uppercase">Exercise Price</div>
                  <div className="text-lg font-bold text-primary">${grant.pricePerShare.toFixed(2)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <GrantModal 
        grantId={selectedGrantId} 
        onClose={() => setSelectedGrantId(null)} 
      />
    </div>
  );
};

export default Portfolio;