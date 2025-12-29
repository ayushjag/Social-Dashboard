import React from 'react';
import { Post } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ChartsProps {
  posts: Post[];
}

export const Charts: React.FC<ChartsProps> = ({ posts }) => {
  // Aggregate views by platform
  const data = React.useMemo(() => {
    const agg: Record<string, number> = { Instagram: 0, Twitter: 0, LinkedIn: 0, YouTube: 0 };
    posts.forEach(p => {
      if (agg[p.platform] !== undefined) {
        agg[p.platform] += p.views;
      }
    });
    return Object.keys(agg).map(key => ({ name: key, views: agg[key] }));
  }, [posts]);

  const COLORS = {
    Instagram: '#db2777', // pink-600
    Twitter: '#0ea5e9',   // sky-500
    LinkedIn: '#1d4ed8',  // blue-700
    YouTube: '#dc2626',   // red-600
  };

  if (posts.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
      <h3 className="text-slate-800 font-semibold mb-4">Total Views by Platform</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => new Intl.NumberFormat('en-US', { notation: "compact" }).format(value)} />
            <Tooltip
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="views" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={(COLORS as any)[entry.name] || '#cbd5e1'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
