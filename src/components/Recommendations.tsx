import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ShopifyOrder } from '../types';
import { getPersonalizedRecommendations } from '../services/geminiService';

interface RecommendationsProps {
  order: ShopifyOrder;
}

export default function Recommendations({ order }: RecommendationsProps) {
  const { t } = useTranslation();
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const items = order.line_items.map(i => i.title);
      const recs = await getPersonalizedRecommendations(items);
      setRecommendations(recs);
      setLoading(false);
    }
    load();
  }, [order]);

  if (loading) return (
    <div className="h-48 bg-white/50 rounded-3xl flex items-center justify-center animate-pulse">
      <Loader2 className="animate-spin text-black/20" />
    </div>
  );

  return (
    <div className="bg-surface rounded-xl border border-border shadow-sm flex flex-col h-fit">
      <div className="p-4 border-b border-background">
        <h3 className="text-sm font-bold">Complete Your Look</h3>
        <p className="text-[10px] text-ink-light font-bold uppercase tracking-widest leading-none mt-1">Based on order history</p>
      </div>

      <div className="p-4 space-y-4">
        {recommendations.map((rec, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group flex gap-3 px-2 py-3 rounded-lg hover:bg-background transition-colors cursor-pointer"
          >
            <div className="w-14 h-14 bg-background rounded border border-border flex-shrink-0 flex items-center justify-center text-border-accent">
              <Package size={24} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate tracking-tight">{rec.title}</p>
              <p className="text-xs text-primary font-bold mt-0.5">{rec.price}</p>
              <button className="mt-2 text-[10px] font-bold text-ink underline decoration-primary underline-offset-2 hover:text-primary transition-colors">Quick Add</button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-auto p-4 bg-background border-t border-border rounded-b-xl">
        <button className="w-full text-[10px] font-bold flex items-center justify-center gap-2 uppercase tracking-widest hover:text-primary transition-colors">
          More Suggestions
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}
