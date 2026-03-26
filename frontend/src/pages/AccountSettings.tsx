import React, { useState, useEffect } from 'react';
import { User as UserIcon, Mail, Shield, Bell, CreditCard, ChevronRight, Save } from 'lucide-react';
import { equityService } from '@/services/equity.service';
import { User } from '@/types';
import { cn } from '@/lib/utils';

const AccountSettings = () => {
  const [activeSection, setActiveSection] = useState('profile');
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await equityService.getUser();
        setUser(data);
      } catch (error) {
        console.error('Failed to fetch user:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const menuItems = [
    { id: 'profile', name: 'Profile Information', icon: UserIcon },
    { id: 'security', name: 'Login & Security', icon: Shield },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'billing', name: 'Billing & Tax', icon: CreditCard },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight">Account Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account preferences and security.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={cn(
                "flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-bold transition-all",
                activeSection === item.id 
                  ? "bg-primary text-primary-foreground shadow-md scale-[1.02]" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4 h-4" />
                {item.name}
              </div>
              {activeSection === item.id && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
        </div>

        <div className="lg:col-span-3">
          <div className="bg-card rounded-2xl border border-border shadow-sm p-8">
            {activeSection === 'profile' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-1">Personal Details</h2>
                  <p className="text-sm text-muted-foreground">This information will be used for your equity grants and tax forms.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      value={user.name}
                      readOnly
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none font-semibold text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Designation</label>
                    <input 
                      type="text" 
                      value={user.designation}
                      readOnly
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none font-semibold text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Company Name</label>
                    <input 
                      type="text" 
                      value={user.companyName}
                      readOnly
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none font-semibold text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Password</label>
                    <input 
                      type="password" 
                      value="••••••••••••"
                      readOnly
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none font-semibold text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Primary Email (Work)</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input 
                        type="email" 
                        value={user.primaryEmail}
                        readOnly
                        className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none font-semibold text-foreground"
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground">Used for daily notifications and single sign-on.</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Personal Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input 
                        type="email" 
                        value={user.backupEmail}
                        readOnly
                        className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none font-semibold text-foreground"
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground">Crucial for maintaining access to your equity after leaving the company.</p>
                  </div>
                </div>

                <div className="flex justify-end pt-6">
                  <button className="flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg hover:bg-primary/90 transition-all active:scale-95">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeSection !== 'profile' && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-bold text-foreground">Advanced Settings</h3>
                <p className="text-muted-foreground max-w-xs mt-2">These settings are currently managed by your organization's equity administrator.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
