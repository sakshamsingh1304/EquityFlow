import React, { useState, useEffect } from 'react';
import { X, FileText, Download, User, Mail, Info } from 'lucide-react';
import { equityService } from '@/services/equity.service';
import { Badge } from './PortfolioComponents';
import { cn } from '@/lib/utils';
import { VestingPeriod, Grant, User as UserType } from '@/types';

interface GrantModalProps {
  grantId: string | null;
  onClose: () => void;
}

const GrantModal = ({ grantId, onClose }: GrantModalProps) => {
  const [activeTab, setActiveTab] = useState<'details' | 'exercise' | 'vesting'>('details');
  const [grant, setGrant] = useState<Grant | null>(null);
  const [user, setUser] = useState<UserType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!grantId) return;
      setIsLoading(true);
      try {
        const [grantData, userData] = await Promise.all([
          equityService.getGrantById(grantId),
          equityService.getUser()
        ]);
        setGrant(grantData);
        setUser(userData);
      } catch (error) {
        console.error('Failed to fetch modal data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [grantId]);

  if (!grantId) return null;

  if (isLoading) return null; // Or a mini loader
  if (!grant || !user) return null;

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
        cumulativeVested: (periods.length > 0 ? periods[periods.length - 1].cumulativeVested : 0) + amount
      });
    }
    return periods;
  };

  const schedule = generateSchedule();

  return (
    <div className="fixed top-0 bottom-0 right-0 left-64 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px] animate-in fade-in duration-300">
      <div 
        className="bg-card w-full max-w-4xl max-h-[90vh] rounded-3xl border border-border shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-border flex justify-between items-start bg-muted/30">
          <div className="flex gap-4">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
              <User className="text-primary-foreground w-7 h-7" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Option Grant Holder</div>
              <h2 className="text-2xl font-black text-foreground">{user.name}</h2>
              <div className="flex items-center gap-2 text-muted-foreground text-sm mt-0.5">
                <Mail className="w-3.5 h-3.5" />
                {user.primaryEmail}
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Grant Meta */}
          <div className="flex flex-wrap items-center gap-4 justify-between">
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-muted rounded-lg border border-border text-xs font-bold text-muted-foreground tracking-widest uppercase">
                {grant.grantId}
              </div>
              <h3 className="text-xl font-bold text-foreground">{grant.type} Options</h3>
              <Badge variant="success">{grant.status}</Badge>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-xs font-bold hover:bg-primary/90 transition-all shadow-md active:scale-95">
              <Download className="w-3.5 h-3.5" />
              Download Agreement
            </button>
          </div>

          {/* Quantities Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Original Quantity", value: grant.originalQuantity.toLocaleString(), color: "text-foreground" },
              { label: "Exercised", value: grant.exercised.toLocaleString(), color: "text-primary" },
              { label: "Yet to Vest", value: grant.remaining.toLocaleString(), color: "text-foreground" },
              { label: "Expired Quantity", value: grant.expiredQuantity.toLocaleString(), color: "text-destructive" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-muted/30 p-5 rounded-2xl border border-border">
                <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mb-2">{stat.label}</div>
                <div className={cn("text-xl font-black", stat.color)}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="space-y-6">
            <div className="flex gap-6 border-b border-border">
              {[
                { id: 'details', label: 'Details' },
                { id: 'exercise', label: 'Exercise periods' },
                { id: 'vesting', label: 'Vesting schedule' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "pb-3 text-xs font-bold uppercase tracking-widest transition-all relative",
                    activeTab === tab.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              ))}
            </div>

            <div className="min-h-[300px]">
              {activeTab === 'details' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-300">
                  <div className="bg-accent/30 p-6 rounded-2xl border border-primary/10">
                    <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                      <Info className="w-4 h-4 text-primary" />
                      Grant Summary & Terms
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      This grant follows a standard <span className="text-foreground font-semibold">1/48 monthly vesting schedule</span> with a 
                      <span className="text-foreground font-semibold"> 1-year cliff</span>. The cliff expires on 
                      <span className="text-foreground font-semibold"> {new Date(new Date(grant.vestingStart).setFullYear(new Date(grant.vestingStart).getFullYear() + 1)).toLocaleDateString()}</span>.
                    </p>
                    <div className="grid grid-cols-2 gap-6 mt-6">
                      <div>
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Issue Date</div>
                        <div className="text-sm font-semibold text-foreground">{new Date(grant.issueDate).toLocaleDateString()}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Exercise Price</div>
                        <div className="text-sm font-semibold text-primary font-mono">${grant.pricePerShare.toFixed(2)} / share</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'exercise' && (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center animate-in fade-in slide-in-from-left-4 duration-300">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mb-4">
                    <FileText className="text-muted-foreground w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-foreground">No active exercise periods</h4>
                  <p className="text-sm text-muted-foreground max-w-xs mt-1">Exercise windows will appear here when they become available for this grant.</p>
                </div>
              )}

              {activeTab === 'vesting' && (
                <div className="bg-card rounded-2xl border border-border overflow-hidden animate-in fade-in slide-in-from-left-4 duration-300">
                  <div className="overflow-x-auto max-h-[400px]">
                    <table className="w-full text-left">
                      <thead className="bg-muted/50 sticky top-0 z-10 border-b border-border">
                        <tr>
                          <th className="px-6 py-4 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Period</th>
                          <th className="px-6 py-4 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Vesting Date</th>
                          <th className="px-6 py-4 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Amount</th>
                          <th className="px-6 py-4 text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Cumulative</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {schedule.slice(0, 12).map((row) => (
                          <tr key={row.period} className="hover:bg-muted/30 transition-colors">
                            <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{row.period}</td>
                            <td className="px-6 py-4 text-xs font-semibold text-foreground">{row.vestingDate}</td>
                            <td className="px-6 py-4 text-xs text-foreground">
                              {row.amountVested > 0 ? `+${row.amountVested.toLocaleString()}` : '—'}
                            </td>
                            <td className="px-6 py-4 text-xs font-bold text-primary">{row.cumulativeVested.toLocaleString()}</td>
                          </tr>
                        ))}
                        <tr className="bg-muted/20">
                          <td colSpan={4} className="px-6 py-3 text-[10px] text-center font-bold text-muted-foreground uppercase tracking-widest italic">
                            ... Monthly vesting continues for 48 months total ...
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrantModal;