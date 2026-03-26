import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, FileText, ChevronRight } from 'lucide-react';
import { equityService } from '@/services/equity.service';
import { Badge } from '@/components/ui/PortfolioComponents';
import { cn } from '@/lib/utils';
import { VestingPeriod, Grant } from '@/types';

const GrantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'summary' | 'vesting'>('summary');
  const [grant, setGrant] = useState<Grant | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchGrant = async () => {
      if (!id) return;
      try {
        const data = await equityService.getGrantById(id);
        setGrant(data);
      } catch (error) {
        console.error('Failed to fetch grant details:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGrant();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!grant) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-muted-foreground">Grant not found</p>
        <button 
          onClick={() => navigate('/')}
          className="text-primary font-bold hover:underline"
        >
          Back to Portfolio
        </button>
      </div>
    );
  }

  // Generate Vesting Schedule
  const generateSchedule = (): VestingPeriod[] => {
    const periods: VestingPeriod[] = [];
    const monthlyAmount = Math.floor(grant.originalQuantity / 48);
    const cliffAmount = monthlyAmount * 12;
    const startDate = new Date(grant.vestingStart);

    for (let i = 1; i <= 48; i++) {
      const date = new Date(startDate);
      date.setMonth(date.getMonth() + i);
      
      let amount = 0;
      if (i === 12) amount = cliffAmount;
      else if (i > 12) amount = monthlyAmount;

      periods.push({
        period: i,
        vestingDate: date.toLocaleDateString(),
        amountVested: amount,
        cumulativeVested: periods.reduce((acc, p) => acc + p.amountVested, 0) + amount
      });
    }
    return periods;
  };

  const schedule = generateSchedule();

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Portfolio
      </button>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-card p-6 rounded-2xl border border-border shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
            <FileText className="text-primary w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">{grant.grantId}</h1>
              <Badge variant="success">{grant.status}</Badge>
            </div>
            <p className="text-muted-foreground">{grant.type} Options • Issued on {new Date(grant.issueDate).toLocaleDateString()}</p>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors shadow-md">
          <Download className="w-4 h-4" />
          Download Agreement
        </button>
      </div>

      <div className="border-b border-border flex gap-8">
        {['summary', 'vesting'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={cn(
              "pb-4 text-sm font-bold capitalize transition-all relative",
              activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
            )}
          </button>
        ))}
      </div>

      <div className="transition-all duration-300">
        {activeTab === 'summary' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Original Quantity", value: grant.originalQuantity.toLocaleString(), color: "text-foreground" },
              { label: "Exercised", value: grant.exercised.toLocaleString(), color: "text-primary" },
              { label: "Yet to Vest", value: grant.remaining.toLocaleString(), color: "text-foreground" },
              { label: "Expired Quantity", value: grant.expiredQuantity.toLocaleString(), color: "text-destructive" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-card p-6 rounded-2xl border border-border">
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">{stat.label}</div>
                <div className={cn("text-2xl font-black", stat.color)}>{stat.value}</div>
              </div>
            ))}
            
            <div className="md:col-span-2 lg:col-span-4 bg-accent/30 p-6 rounded-2xl border border-primary/10 mt-2">
              <h3 className="font-bold text-foreground mb-2">Vesting Terms</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This grant follows a standard <span className="text-foreground font-semibold">1/48 monthly vesting schedule</span> with a 
                <span className="text-foreground font-semibold"> 1-year cliff</span>. The cliff expires on 
                <span className="text-foreground font-semibold"> {new Date(new Date(grant.vestingStart).setFullYear(new Date(grant.vestingStart).getFullYear() + 1)).toLocaleDateString()}</span>, 
                at which point 25% of the total shares will vest.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Period</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Vesting Date</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Amount Vested</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Cumulative</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {schedule.map((row) => (
                    <tr key={row.period} className="hover:bg-muted/30 transition-colors group">
                      <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{row.period}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">{row.vestingDate}</td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {row.amountVested > 0 ? `+${row.amountVested.toLocaleString()}` : '—'}
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-primary">{row.cumulativeVested.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div 
                            style={{ width: `${(row.cumulativeVested / grant.originalQuantity) * 100}%` }}
                            className="h-full bg-primary transition-all duration-300"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GrantDetails;
