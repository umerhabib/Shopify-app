import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, TrendingUp } from 'lucide-react';

const data = [
  { name: 'Mon', searches: 40, status: 24 },
  { name: 'Tue', searches: 30, status: 13 },
  { name: 'Wed', searches: 20, status: 98 },
  { name: 'Thu', searches: 27, status: 39 },
  { name: 'Fri', searches: 18, status: 48 },
  { name: 'Sat', searches: 23, status: 38 },
  { name: 'Sun', searches: 34, status: 43 },
];

export default function Analytics() {
  const { t } = useTranslation();

  return (
    <div className="bg-surface p-6 rounded-xl border border-border shadow-sm space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-background rounded-lg border border-border">
            <LayoutDashboard size={18} className="text-primary" />
          </div>
          <div>
            <h4 className="text-sm font-bold">Search Performance</h4>
            <p className="text-[10px] text-ink-light font-bold uppercase tracking-widest">Active lookups now</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold animate-pulse">LIVE</span>
           <div className="flex items-center gap-1 text-primary">
              <TrendingUp size={14} />
              <span className="text-xs font-bold">+12%</span>
           </div>
        </div>
      </div>

      <div className="h-[250px] w-full bg-[#FAFBFB] rounded-lg border border-background p-4 shadow-inner">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.03)" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 9, fontWeight: 700, fill: '#6D7175' }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 9, fontWeight: 700, fill: '#6D7175' }} 
            />
            <Tooltip 
              cursor={{ fill: 'rgba(0,0,0,0.02)' }}
              contentStyle={{ 
                borderRadius: '8px', 
                border: '1px solid #E1E3E5', 
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                fontSize: '10px',
                fontWeight: 'bold'
              }}
            />
            <Bar dataKey="searches" fill="#008060" radius={[2, 2, 0, 0]} barSize={20}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fillOpacity={0.6 + (index * 0.05)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-background rounded border border-border">
          <p className="text-[9px] uppercase tracking-widest font-bold text-ink-light mb-1">Total Users</p>
          <p className="text-xl font-bold">1,248</p>
        </div>
        <div className="p-4 bg-background rounded border border-border">
          <p className="text-[9px] uppercase tracking-widest font-bold text-ink-light mb-1">Top Locale</p>
          <p className="text-sm font-bold truncate">United States (82%)</p>
        </div>
      </div>
    </div>
  );
}
