import React, { useState } from 'react';
import { PostFormData, Platform } from '../types';
import { Send, PlusCircle } from 'lucide-react';

interface PostFormProps {
  onSubmit: (data: PostFormData) => Promise<void>;
  isSubmitting: boolean;
}

const INITIAL_STATE: PostFormData = {
  platform: 'Twitter',
  postUrl: '',
  content: '',
  likes: 0,
  comments: 0,
  shares: 0,
  views: 0,
};

export const PostForm: React.FC<PostFormProps> = ({ onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState<PostFormData>(INITIAL_STATE);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: ['likes', 'comments', 'shares', 'views'].includes(name) ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
    setFormData(INITIAL_STATE);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-6">
      <div className="flex items-center gap-2 mb-6">
        <PlusCircle className="w-5 h-5 text-indigo-600" />
        <h2 className="text-lg font-semibold text-slate-800">Add New Post</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Platform</label>
          <select
            name="platform"
            value={formData.platform}
            onChange={handleChange}
            className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          >
            <option value="Instagram">Instagram</option>
            <option value="Twitter">Twitter</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="YouTube">YouTube</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Post URL</label>
          <input
            type="url"
            name="postUrl"
            value={formData.postUrl}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Content / Caption</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows={3}
            placeholder="What's this post about?"
            className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Likes</label>
            <input
              type="number"
              name="likes"
              min="0"
              value={formData.likes}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Comments</label>
            <input
              type="number"
              name="comments"
              min="0"
              value={formData.comments}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Shares</label>
            <input
              type="number"
              name="shares"
              min="0"
              value={formData.shares}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Views</label>
            <input
              type="number"
              name="views"
              min="0"
              value={formData.views}
              onChange={handleChange}
              className="w-full rounded-lg border-slate-300 border p-2 text-sm focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            'Adding...'
          ) : (
            <>
              <Send className="w-4 h-4" />
              Add Post
            </>
          )}
        </button>
      </form>
    </div>
  );
};
