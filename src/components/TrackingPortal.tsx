import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, Mail, ChevronRight, AlertCircle, Loader2, LayoutDashboard, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError } from '../lib/firebase';
import { ShopifyOrder } from '../types';
import OrderDisplay from './OrderDisplay';
import Recommendations from './Recommendations';
import Analytics from './Analytics';

export default function TrackingPortal() {
  const { t, i18n } = useTranslation();
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<ShopifyOrder | null>(null);
  const [error, setError] = useState('');
  const [view, setView] = useState<'customer' | 'merchant'>('customer');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber || !email) return;

    setLoading(true);
    setError('');

    try {
      // 1. Log behavior to analytics proxy
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventType: 'order_search', params: { orderNumber, email } })
      });

      // 2. Fetch from Shopify Proxy (server-side)
      const res = await fetch(`/api/shopify/order/${encodeURIComponent(orderNumber)}?email=${encodeURIComponent(email)}`);
      
      if (!res.ok) throw new Error('Order not found');
      
      const data: ShopifyOrder = await res.json();
      
      // 3. Cache and listen for real-time updates in Firestore
      // Using order.id as doc ID
      const orderPath = `orders/${data.id.replace('gid://shopify/Order/', '')}`;
      const orderRef = doc(db, orderPath);
      try {
        await setDoc(orderRef, { ...data, lastSyncedAt: serverTimestamp() }, { merge: true });
      } catch (fErr) {
        handleFirestoreError(fErr, 'write', orderPath);
      }

      setOrder(data);
    } catch (err) {
      console.error(err);
      setError(t('notFound'));
    } finally {
      setLoading(false);
    }
  };

  const toggleLanguage = () => {
    const next = i18n.language === 'en' ? 'fr' : 'en';
    i18n.changeLanguage(next);
  };

  return (
    <div className="min-h-screen bg-background text-ink font-sans selection:bg-primary/20 selection:text-ink">
      {/* Top Navigation Bar */}
      <header className="bg-surface border-b border-border h-16 flex items-center justify-between px-6 shrink-0 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <div className="bg-primary w-8 h-8 rounded-lg flex items-center justify-center text-white">
                <Package size={20} />
              </div>
              <span className="font-bold text-lg tracking-tight">TrackWise <span className="text-primary">Shopify</span></span>
            </motion.div>
            
            <div className="hidden lg:flex gap-6 text-sm font-medium text-ink-light">
              <button 
                onClick={() => setView('customer')}
                className={`pb-5 mt-5 transition-colors ${view === 'customer' ? 'text-ink border-b-2 border-primary' : 'hover:text-ink'}`}
              >
                Tracking Dashboard
              </button>
              <button 
                onClick={() => setView('merchant')}
                className={`pb-5 mt-5 transition-colors ${view === 'merchant' ? 'text-ink border-b-2 border-primary' : 'hover:text-ink'}`}
              >
                Analytics
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1.5 border border-border rounded bg-surface cursor-pointer text-xs font-semibold hover:bg-background transition-colors"
            >
              {i18n.language.toUpperCase()}
            </button>
            <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-xs font-bold">JD</div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {view === 'merchant' ? (
            <motion.section
              key="merchant"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              <div className="space-y-1">
                <h2 className="text-2xl font-bold">Live Customer Insights</h2>
                <p className="text-ink-light text-sm">Real-time performance and customer behavior tracking.</p>
              </div>
              <div className="grid lg:grid-cols-3 gap-6">
                 <div className="lg:col-span-3">
                   <Analytics />
                 </div>
              </div>
            </motion.section>
          ) : !order ? (
            <motion.section 
              key="search"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <div className="text-center space-y-3 py-8">
                <h2 className="text-4xl font-bold tracking-tight">
                  Track Your Order
                </h2>
                <p className="text-ink-light mx-auto">
                  Experience seamless tracking with real-time updates and AI insights.
                </p>
              </div>

              <div className="bg-surface p-6 rounded-xl border border-border shadow-sm space-y-6">
                <form onSubmit={handleTrack} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-ink px-1">
                        {t('orderNumber')}
                      </label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-border-accent" size={18} />
                        <input 
                          type="text" 
                          required
                          placeholder={t('searchPlaceholder')}
                          value={orderNumber}
                          onChange={(e) => setOrderNumber(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border border-border-accent rounded-md focus:ring-2 focus:ring-primary focus:outline-none transition-all placeholder:text-border-accent bg-surface"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-ink px-1">
                        {t('email')}
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-border-accent" size={18} />
                        <input 
                          type="email" 
                          required
                          placeholder={t('emailPlaceholder')}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border border-border-accent rounded-md focus:ring-2 focus:ring-primary focus:outline-none transition-all placeholder:text-border-accent bg-surface"
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    disabled={loading}
                    className="w-full py-3 bg-ink text-white rounded-md font-medium text-base flex items-center justify-center gap-2 hover:bg-black active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none group shadow-sm"
                  >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <ChevronRight size={20} />}
                    {loading ? t('tracking') : t('trackBtn')}
                  </button>
                </form>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-lg text-sm border border-red-100"
                  >
                    <AlertCircle size={16} />
                    {error}
                  </motion.div>
                )}
              </div>
            </motion.section>
          ) : (
            <motion.div 
              key="details"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col lg:flex-row gap-6 pb-20"
            >
              <div className="flex-[3] space-y-6">
                <button 
                  onClick={() => setOrder(null)}
                  className="flex items-center gap-2 text-xs font-bold text-ink-light hover:text-ink transition-colors px-1"
                >
                  ← {t('backToSearch')}
                </button>

                <OrderDisplay order={order} />
              </div>
              
              <div className="flex-1 space-y-6">
                <Recommendations order={order} />
                
                <div className="bg-surface p-5 rounded-xl border border-border shadow-sm h-fit">
                  <h3 className="text-sm font-bold mb-3">Support</h3>
                  <p className="text-xs text-ink-light mb-4">Need help with your shipment? Our support agents are available 24/7.</p>
                  <button className="w-full py-2 bg-surface text-ink border border-border rounded-md text-xs font-bold hover:bg-background transition-colors">Chat with Agents</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Status Bar */}
      <footer className="bg-ink h-10 px-6 flex items-center justify-between text-white text-[11px] shrink-0 sticky bottom-0 z-50">
        <div className="flex items-center gap-4">
          <span className="opacity-70">Notification Service: <span className="opacity-100 font-bold">Active</span></span>
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
        </div>
        <div className="hidden md:flex gap-6 uppercase font-bold tracking-widest">
          <a href="#" className="hover:text-primary transition-colors">SMS Alerts</a>
          <a href="#" className="hover:text-primary transition-colors">Email History</a>
          <a href="#" className="hover:text-primary transition-colors">Webhook Logs</a>
        </div>
      </footer>
    </div>
  );
}
