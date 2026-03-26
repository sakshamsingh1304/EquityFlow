import React, { useState, useEffect } from 'react';
import { Plus, Filter, Search, Download, ChevronRight, TrendingUp, Wallet, Shield } from 'lucide-react';
import { equityService } from '@/services/equity.service';
import { Badge } from '@/components/ui/PortfolioComponents';
import ExerciseModeler from '@/components/ui/ExerciseModeler';
import { Exercise } from '@/types';

const Exercises = () => {
  const [isModelerOpen, setIsModelerOpen] = useState(false);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await equityService.getExercises();
        setExercises(data);
      } catch (error) {
        console.error('Failed to fetch exercises:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalQuantity = exercises.reduce((acc, ex) => acc + ex.quantity, 0);
  const totalGain = exercises.reduce((acc, ex) => acc + ex.estimatedGain, 0);
  const totalTax = exercises.reduce((acc, ex) => acc + ex.taxLiability, 0);
  const totalCost = exercises.reduce((acc, ex) => acc + ex.totalCost, 0);

  const stats = [
    { label: "Total Exercised", value: totalQuantity.toLocaleString(), sub: "Shares", icon: Shield, color: "text-primary" },
    { label: "Estimated Gain", value: `$${totalGain.toLocaleString()}`, sub: "+15.2%", icon: TrendingUp, color: "text-emerald-500" },
    { label: "Tax Liability", value: `$${totalTax.toLocaleString()}`, sub: "Estimated", icon: Wallet, color: "text-amber-500" },
    { label: "Total Cost", value: `$${totalCost.toLocaleString()}`, sub: "Paid", icon: Download, color: "text-foreground" },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">Exercise Management</h1>
          <p className="text-muted-foreground mt-1">Track your stock option exercises and tax liabilities.</p>
        </div>
        <button 
          onClick={() => setIsModelerOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-foreground dark:bg-primary text-background dark:text-primary-foreground rounded-xl font-bold shadow-lg hover:scale-[1.02] transition-all active:scale-95"
        >
          <Plus className="w-5 h-5" />
          New Exercise
        </button>
      </div>

      <ExerciseModeler isOpen={isModelerOpen} onClose={() => setIsModelerOpen(false)} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-card p-6 rounded-2xl border border-border shadow-sm group hover:border-primary/30 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
                <stat.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
              </div>
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-2xl font-black ${stat.color}`}>{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border flex flex-col md:flex-row gap-4 items-center justify-between bg-muted/20">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by Grant ID..."
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm text-foreground focus:ring-2 focus:ring-primary/20 outline-none"
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-background border border-border rounded-lg text-sm font-semibold text-foreground hover:bg-muted transition-all flex-1 md:flex-none">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-background border border-border rounded-lg text-sm font-semibold text-foreground hover:bg-muted transition-all flex-1 md:flex-none">
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Exercise Date</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Grant ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Quantity</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Gain/Loss</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Cost</th>
                <th className="px-6 py-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {exercises.map((ex) => (
                <tr key={ex.id} className="hover:bg-muted/30 transition-colors cursor-pointer group">
                  <td className="px-6 py-4 text-sm font-semibold text-foreground">{new Date(ex.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{ex.grantId}</td>
                  <td className="px-6 py-4 text-sm font-bold text-foreground">{ex.quantity.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm font-bold text-emerald-500">+${ex.estimatedGain.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-foreground">${ex.totalCost.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <Badge variant="success">Completed</Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground group-hover:text-primary">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Exercises;
