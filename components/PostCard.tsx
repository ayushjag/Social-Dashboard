import React from 'react';
import { Post, Platform } from '../types';
import { Heart, MessageCircle, Share2, Eye, ExternalLink, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

interface PostCardProps {
  post: Post;
}

const PlatformIcon: React.FC<{ platform: Platform }> = ({ platform }) => {
  switch (platform) {
    case 'Instagram': return <Instagram className="w-5 h-5 text-pink-600" />;
    case 'Twitter': return <Twitter className="w-5 h-5 text-sky-500" />;
    case 'LinkedIn': return <Linkedin className="w-5 h-5 text-blue-700" />;
    case 'YouTube': return <Youtube className="w-5 h-5 text-red-600" />;
    default: return null;
  }
};

const PlatformBadgeColor: Record<Platform, string> = {
  Instagram: 'bg-pink-50 text-pink-700 border-pink-100',
  Twitter: 'bg-sky-50 text-sky-700 border-sky-100',
  LinkedIn: 'bg-blue-50 text-blue-700 border-blue-100',
  YouTube: 'bg-red-50 text-red-700 border-red-100',
};

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('en-US', { notation: "compact", compactDisplay: "short" }).format(num);
};

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="flex justify-between items-start mb-3">
        <div className={`flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs font-medium ${PlatformBadgeColor[post.platform]}`}>
          <PlatformIcon platform={post.platform} />
          {post.platform}
        </div>
        {post.postUrl && (
          <a
            href={post.postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-indigo-600 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      <p className="text-slate-700 text-sm mb-6 flex-grow line-clamp-3">
        {post.content}
      </p>

      <div className="grid grid-cols-4 gap-2 pt-4 border-t border-slate-100">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1 text-slate-500">
            <Heart className="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold text-slate-700">{formatNumber(post.likes)}</span>
          <span className="text-[10px] text-slate-400">Likes</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1 text-slate-500">
            <MessageCircle className="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold text-slate-700">{formatNumber(post.comments)}</span>
          <span className="text-[10px] text-slate-400">Comments</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1 text-slate-500">
            <Share2 className="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold text-slate-700">{formatNumber(post.shares)}</span>
          <span className="text-[10px] text-slate-400">Shares</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1 text-slate-500">
            <Eye className="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold text-slate-700">{formatNumber(post.views)}</span>
          <span className="text-[10px] text-slate-400">Views</span>
        </div>
      </div>
    </div>
  );
};
