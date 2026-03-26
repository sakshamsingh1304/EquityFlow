import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  Award, 
  Settings, 
  RefreshCw, 
  Monitor, 
  ShieldCheck 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { equityService } from '@/services/equity.service';
import { User } from '@/types';

const Sidebar = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await equityService.getUser();
        setUser(data);
      } catch (error) {
        console.error('Failed to fetch user in sidebar:', error);
      }
    };
    fetchData();
  }, []);

  const navItems = [
    { name: 'Portfolio', icon: LayoutDashboard, path: '/' },
    { name: 'Exercises', icon: Activity, path: '/exercises' },
    { name: 'Equity Rewards', icon: Award, path: '/rewards' },
    { name: 'Account Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className="w-64 h-full bg-sidebar border-r border-sidebar-border flex flex-col transition-colors duration-200">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <ShieldCheck className="text-primary-foreground w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-sidebar-foreground">EquityFlow</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 m-4 bg-muted rounded-xl border border-border">
        <div className="text-[10px] uppercase font-bold text-muted-foreground mb-2 tracking-wider">Support Widget</div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Support PIN</div>
              <div className="text-lg font-mono font-bold tracking-widest text-foreground">{user?.supportPin || '------'}</div>
            </div>
            <button className="p-1.5 hover:bg-background rounded-md transition-colors text-primary">
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
          
          <button className="flex items-center justify-center gap-2 w-full py-2 bg-background border border-border rounded-lg text-[11px] font-semibold hover:bg-accent transition-colors text-foreground">
            <Monitor className="w-3.5 h-3.5" />
            Start Co-browsing Session
          </button>
          
          <div className="text-[9px] text-center text-muted-foreground leading-tight">
            Use this PIN when speaking with our support team for secure account access.
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
