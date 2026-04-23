import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Package, Truck, CheckCircle, ExternalLink } from 'lucide-react';
import { ShopifyOrder } from '../types';
import { useTranslation } from 'react-i18next';

interface OrderDisplayProps {
  order: ShopifyOrder;
}

export default function OrderDisplay({ order }: OrderDisplayProps) {
  const { t } = useTranslation();

  const statusSteps = [
    { label: 'Confirmed', icon: CheckCircle, active: true },
    { label: 'Processing', icon: Package, active: true },
    { label: 'Shipped', icon: Truck, active: order.fulfillment_status === 'shipped' },
    { label: 'Delivered', icon: MapPin, active: order.status === 'fulfilled' }
  ];

  return (
    <div className="space-y-6">
      {/* Order Status Detail Card */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface rounded-xl border border-border shadow-sm flex flex-col"
      >
        <div className="px-6 py-4 border-b border-background flex justify-between items-center">
          <div>
            <span className="text-[10px] text-ink-light uppercase font-bold tracking-wider">{t('status')}</span>
            <h1 className="text-xl font-bold">#{order.name}</h1>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#E3F1DF] text-primary transition-all">
              {order.fulfillment_status === 'shipped' ? t('shipped') : t('pending')}
            </span>
            <p className="text-[10px] text-ink-light mt-1 uppercase font-bold tracking-[0.05em]">Exp. delivery soon</p>
          </div>
        </div>
        
        <div className="p-8 pb-10">
          {/* Progress Tracker */}
          <div className="relative flex justify-between mb-12 px-6">
            <div className="absolute top-5 left-10 right-10 h-1 bg-background -z-0"></div>
            <div 
              className="absolute top-5 left-10 h-1 bg-primary -z-0 transition-all duration-1000" 
              style={{ width: order.fulfillment_status === 'shipped' ? '66%' : '33%' }}
            ></div>
            
            {statusSteps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${step.active ? 'bg-primary text-white' : 'bg-surface border-2 border-border text-ink-light font-bold'}`}>
                  {step.active ? <CheckCircle size={20} /> : <span className="text-xs">{i + 1}</span>}
                </div>
                <span className={`text-[10px] font-bold mt-2 uppercase tracking-tight transition-opacity ${step.active ? 'text-ink' : 'text-ink-light opacity-50'}`}>{step.label}</span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-4 pr-4">
              <h3 className="text-[10px] font-bold uppercase text-ink-light tracking-widest mb-4">Latest Updates</h3>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-primary flex-shrink-0"></div>
                <div>
                  <p className="font-bold leading-tight">Arrived at Regional Sort Facility</p>
                  <p className="text-[10px] text-ink-light uppercase font-bold tracking-tighter mt-1">Chicago, IL • Oct 22, 2023 at 08:45 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 mt-1.5 rounded-full bg-border-accent flex-shrink-0"></div>
                <div>
                  <p className="font-bold text-ink-light leading-tight">Departed Logistics Hub</p>
                  <p className="text-[10px] text-ink-light uppercase font-bold tracking-tighter mt-1">Memphis, TN • Oct 21, 2023 at 04:20 PM</p>
                </div>
              </div>
            </div>

            <div className="bg-[#FAFBFB] p-5 rounded-lg border border-border shadow-inner">
              <h3 className="font-bold text-[10px] uppercase text-ink-light tracking-widest mb-3">{t('shippingTo')}</h3>
              <p className="font-bold text-base">{order.shipping_address.address1}</p>
              <p className="text-ink-light text-sm">{order.shipping_address.city}, {order.shipping_address.province}</p>
              <p className="text-ink-light text-sm">{order.shipping_address.zip}, {order.shipping_address.country}</p>
              
              <div className="mt-5 pt-4 border-t border-border flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase text-ink-light tracking-wider">Carrier</span>
                <span className="text-xs font-bold text-ink">FedEx Ground</span>
              </div>
              {order.tracking_url && (
                 <a 
                   href={order.tracking_url} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-surface border border-border rounded text-[10px] font-bold uppercase tracking-widest hover:bg-background transition-colors"
                 >
                   View on Carrier Site <ExternalLink size={10} />
                 </a>
               )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Items List */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-surface p-6 rounded-xl border border-border shadow-sm"
      >
        <h4 className="text-[10px] uppercase font-bold text-ink-light tracking-widest mb-6">{t('items')}</h4>
        <div className="space-y-4">
          {order.line_items.map((item, i) => (
            <div key={i} className="flex items-center gap-4 group cursor-pointer p-2 rounded-lg hover:bg-background transition-colors">
              <div className="w-14 h-14 bg-background rounded-md overflow-hidden flex-shrink-0 border border-border">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="font-bold text-sm truncate uppercase tracking-tight">{item.title}</h5>
                <p className="text-[10px] font-bold text-ink-light uppercase">Qty: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm">{order.currency_code} {item.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-background flex justify-between items-center px-2">
           <span className="text-[10px] uppercase font-bold text-ink-light tracking-widest">{t('total')}</span>
           <span className="text-xl font-bold">{order.currency_code} {order.total_price}</span>
        </div>
      </motion.div>
    </div>
  );
}
