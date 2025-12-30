import React from 'react';
import { Post } from '../types';

interface ChartsProps {
  posts: Post[];
}

export const Charts: React.FC<ChartsProps> = ({ posts }) => {
  const data = React.useMemo(() => {
    const agg: Record<string, { views: number; likes: number; posts: number }> = {
      Instagram: { views: 0, likes: 0, posts: 0 },
      Twitter: { views: 0, likes: 0, posts: 0 },
      LinkedIn: { views: 0, likes: 0, posts: 0 },
      YouTube: { views: 0, likes: 0, posts: 0 }
    };
    
    posts.forEach(p => {
      if (agg[p.platform]) {
        agg[p.platform].views += p.views;
        agg[p.platform].likes += p.likes;
        agg[p.platform].posts += 1;
      }
    });
    
    return Object.entries(agg).map(([platform, stats]) => ({
      platform,
      ...stats
    }));
  }, [posts]);

  const COLORS = {
    Instagram: 'bg-pink-500',
    Twitter: 'bg-sky-500',
    LinkedIn: 'bg-blue-600',
    YouTube: 'bg-red-500',
  };

  const maxViews = Math.max(...data.map(d => d.views), 1);

  if (posts.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
      <h3 className="text-slate-800 font-semibold mb-6">Platform Analytics</h3>
      
      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.platform} className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${(COLORS as any)[item.platform]}`}></div>
                <span className="font-medium text-slate-700">{item.platform}</span>
                <span className="text-xs text-slate-500">({item.posts} posts)</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-slate-800">
                  {item.views.toLocaleString()} views
                </div>
                <div className="text-xs text-slate-500">
                  {item.likes.toLocaleString()} likes
                </div>
              </div>
            </div>
            
            <div className="w-full bg-slate-100 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${(COLORS as any)[item.platform]} transition-all duration-500`}
                style={{ width: `${(item.views / maxViews) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};