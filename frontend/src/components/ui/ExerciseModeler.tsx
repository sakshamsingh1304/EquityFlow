import React, { useState, useEffect } from 'react';
import { Calculator, X, Info, TrendingUp, AlertCircle, CreditCard, Landmark, Wallet, Globe, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { equityService } from '@/services/equity.service';
import { Grant } from '@/types';
import { CURRENT_FMV } from '@/data/mockData';

interface ModelerProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModelerStep = 'modeling' | 'payment' | 'success';

const ExerciseModeler = ({ isOpen, onClose }: ModelerProps) => {
  const [step, setStep] = useState<ModelerStep>('modeling');
  const [grants, setGrants] = useState<Grant[]>([]);
  const [selectedGrantId, setSelectedGrantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');

  useEffect(() => {
    const fetchGrants = async () => {
      try {
        const data = await equityService.getGrants();
        setGrants(data);
        if (data.length > 0) {
          setSelectedGrantId(data[0].id);
          // Set initial quantity to 0 as per user preference for input
          setQuantity(0);
        }
      } catch (error) {
        console.error('Failed to fetch grants:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isOpen) {
      fetchGrants();
      setStep('modeling');
      setSelectedPaymentMethod('');
    }
  }, [isOpen]);

  const selectedGrant = grants.find(g => g.id === selectedGrantId);
  
  const exercisePrice = selectedGrant?.pricePerShare || 0;
  const maxAvailable = selectedGrant?.remaining || 0;
  const totalPayable = quantity * exercisePrice;
  
  const grossValue = quantity * CURRENT_FMV;
  const netProfit = grossValue - totalPayable; 
  
  const isQuantityInvalid = quantity > maxAvailable || quantity <= 0;

  const paymentMethods = [
    { id: 'saved', name: 'Saved Payment Information', icon: Wallet },
    { id: 'credit', name: 'Credit Card', icon: CreditCard },
    { id: 'debit', name: 'Debit Card', icon: CreditCard },
    { id: 'upi', name: 'UPI', icon: SmartphoneIcon },
    { id: 'netbanking', name: 'Net Banking', icon: Landmark },
    { id: 'wire', name: 'International Wire Transfer', icon: Globe },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-card w-full max-w-2xl rounded-3xl border border-border shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-border flex justify-between items-center bg-muted/30">
          <div className="flex items-center gap-3">
            {step === 'payment' && (
              <button 
                onClick={() => setStep('modeling')}
                className="p-2 hover:bg-muted rounded-full transition-colors mr-1"
              >
                <ArrowLeft className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
              <Calculator className="text-primary w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {step === 'modeling' ? 'Exercise Modeler' : step === 'payment' ? 'Select Payment Method' : 'Exercise Initiated'}
              </h2>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                {step === 'modeling' ? 'Simulate your potential gains' : step === 'payment' ? 'Choose how you want to pay' : 'Your request has been completed'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {isLoading ? (
          <div className="p-20 flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="max-h-[70vh] overflow-y-auto">
            {step === 'modeling' && (
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Select Option Grant</label>
                    <select 
                      value={selectedGrantId}
                      onChange={(e) => {
                        const id = e.target.value;
                        setSelectedGrantId(id);
                        const grant = grants.find(g => g.id === id);
                        if (grant && quantity > grant.remaining) {
                          setQuantity(grant.remaining);
                        }
                      }}
                      className="w-full px-4 py-3 bg-background border border-border rounded-xl text-sm text-foreground focus:ring-2 focus:ring-primary/20 outline-none font-bold appearance-none cursor-pointer hover:border-primary/30 transition-colors"
                    >
                      {grants.map(g => (
                        <option key={g.id} value={g.id}>{g.grantId} ({g.type})</option>
                      ))}
                    </select>
                    {selectedGrant && (
                      <div className="flex justify-between px-1">
                        <span className="text-[10px] text-muted-foreground">Exercise Price: <span className="font-bold">${selectedGrant.pricePerShare.toFixed(2)}</span></span>
                        <span className="text-[10px] text-muted-foreground">Available: <span className="font-bold">{selectedGrant.remaining.toLocaleString()}</span></span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Quantity to Exercise</label>
                    <input 
                      type="number"
                      value={quantity || ''}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setQuantity(val);
                      }}
                      placeholder="Enter quantity"
                      className={`w-full px-4 py-3 bg-background border rounded-xl text-sm focus:ring-2 outline-none font-bold transition-colors ${
                        quantity > maxAvailable 
                          ? 'border-destructive focus:ring-destructive/20 text-destructive' 
                          : 'border-border focus:ring-primary/20 text-foreground'
                      }`}
                    />
                    {quantity > maxAvailable ? (
                      <p className="text-[10px] text-destructive font-bold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Cannot exceed {maxAvailable.toLocaleString()} available shares
                      </p>
                    ) : (
                      <p className="text-[10px] text-muted-foreground">Max limit: {maxAvailable.toLocaleString()} shares</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Payable Amount ($)</label>
                      <span className="text-[10px] font-bold text-emerald-500">Current FMV: ${CURRENT_FMV.toFixed(2)}</span>
                    </div>
                    <input 
                      type="text"
                      readOnly
                      value={`$${totalPayable.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                      className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-sm font-bold text-foreground cursor-not-allowed"
                    />
                    <p className="text-[10px] text-muted-foreground italic">Calculated: {quantity.toLocaleString()} × ${exercisePrice.toFixed(2)}</p>
                  </div>
                </div>

                <div className="bg-muted/40 rounded-2xl p-6 space-y-4 border border-border">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Modeling Results</h3>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Cost to Exercise</span>
                      <span className="font-bold text-foreground">${totalPayable.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current Gross Value</span>
                      <span className="font-bold text-emerald-600">${grossValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="pt-3 border-t border-border flex justify-between items-baseline">
                      <span className="text-sm font-bold text-foreground">Estimated Net Profit</span>
                      <div className="text-right">
                        <div className="text-2xl font-black text-primary">${netProfit.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                        {totalPayable > 0 && (
                          <div className="text-[10px] text-emerald-500 font-bold flex items-center justify-end gap-1">
                            <TrendingUp className="w-3 h-3" />
                            +{( (netProfit / totalPayable) * 100).toFixed(1)}% ROI
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-900/50 rounded-lg flex gap-3">
                    <Info className="w-4 h-4 text-blue-600 dark:text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-blue-800 dark:text-blue-400 leading-relaxed font-medium">
                      This simulation uses the current Fair Market Value (FMV) of ${CURRENT_FMV.toFixed(2)} to estimate your potential net profit.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div className="p-8">
                <div className="mb-6 bg-primary/5 p-4 rounded-xl border border-primary/10 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Total to Pay</p>
                    <p className="text-2xl font-black text-foreground">${totalPayable.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Exercising</p>
                    <p className="text-sm font-bold text-primary">{quantity.toLocaleString()} Shares</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setSelectedPaymentMethod(method.id)}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                          selectedPaymentMethod === method.id
                            ? 'border-primary bg-primary/5 ring-1 ring-primary shadow-md'
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${selectedPaymentMethod === method.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-bold text-foreground">{method.name}</span>
                        {selectedPaymentMethod === method.id && (
                          <div className="ml-auto">
                            <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                              <div className="w-1.5 h-1.5 bg-white rounded-full" />
                            </div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 'success' && (
              <div className="p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4 scale-110 animate-in zoom-in-50 duration-500">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-foreground mb-2">Success!</h3>
                  <p className="text-muted-foreground font-medium max-w-sm mx-auto">
                    You have successfully initiated the exercise of <span className="text-primary font-bold">{quantity.toLocaleString()} shares</span> from {selectedGrant?.grantId}.
                  </p>
                </div>
                <div className="bg-muted/30 p-4 rounded-2xl border border-border inline-block min-w-[300px]">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-muted-foreground">Transaction ID</span>
                    <span className="font-mono font-bold">TXN-{Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Status</span>
                    <span className="text-emerald-500 font-bold">Transaction Complete</span>
                  </div>
                </div>
                <div className="pt-4">
                  <button 
                    onClick={onClose}
                    className="px-10 py-3 bg-foreground text-background rounded-xl text-sm font-bold hover:opacity-90 transition-opacity"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {step !== 'success' && (
          <div className="p-6 bg-muted/30 border-t border-border flex justify-end gap-3">
            <button onClick={onClose} className="px-6 py-2.5 rounded-xl text-sm font-bold text-muted-foreground hover:bg-muted transition-colors">
              Cancel
            </button>
            {step === 'modeling' ? (
              <button 
                disabled={isQuantityInvalid || isLoading}
                onClick={() => setStep('payment')}
                className="px-8 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold shadow-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
              >
                Initiate Exercise
              </button>
            ) : (
              <button 
                disabled={!selectedPaymentMethod || isLoading}
                onClick={async () => {
                  if (selectedGrantId && quantity > 0) {
                    setIsLoading(true);
                    try {
                      await equityService.exerciseGrant(selectedGrantId, quantity);
                      setStep('success');
                    } catch (error) {
                      console.error('Failed to exercise grant:', error);
                    } finally {
                      setIsLoading(false);
                    }
                  }
                }}
                className="px-8 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold shadow-lg hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
              >
                Confirm Payment
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Helper component for UPI icon
const SmartphoneIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);

export default ExerciseModeler;

