import React from 'react';
import { Sun, Moon, Bell, Search } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { mockUser } from '@/data/mockData';

const Header = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="h-16 border-b border-border bg-white dark:bg-card flex items-center justify-between px-8 transition-colors duration-200">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search grants, exercises, or rewards..."
            className="w-full pl-10 pr-4 py-2 bg-muted/50 border-none rounded-full text-sm text-foreground focus:ring-2 focus:ring-primary/20 transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        
        <button className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-card"></span>
        </button>

        <div className="h-8 w-[1px] bg-border mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-semibold text-foreground">{mockUser.name}</div>
          </div>
          <div className="w-10 h-10 bg-primary/10 text-primary font-bold rounded-full flex items-center justify-center border border-primary/20">
            {mockUser.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
