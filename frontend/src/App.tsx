import React, { useEffect, useState } from 'react';
import { Post, PostFormData } from './types';
import { fetchPosts, createPost } from './services/api';
import { PostForm } from './components/PostForm';
import { PostCard } from './components/PostCard';
import { Charts } from './components/Charts';
import { Activity, LayoutDashboard } from 'lucide-react';

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      console.error('Failed to load posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleCreatePost = async (formData: PostFormData) => {
    try {
      setSubmitting(true);
      const newPost = await createPost(formData);
      setPosts((prev) => [...prev, newPost]);
    } catch (err) {
      alert('Failed to create post');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Activity className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-indigo-600">Social Dashboard</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-1/3">
            <PostForm onSubmit={handleCreatePost} isSubmitting={submitting} />
          </div>

          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Posts', value: posts.length, color: 'text-indigo-600' },
                { label: 'Total Views', value: posts.reduce((acc, curr) => acc + curr.views, 0).toLocaleString(), color: 'text-emerald-600' },
                { label: 'Total Likes', value: posts.reduce((acc, curr) => acc + curr.likes, 0).toLocaleString(), color: 'text-pink-600' },
                { label: 'Avg Engagement', value: posts.length ? Math.round(posts.reduce((acc, curr) => acc + curr.likes + curr.comments, 0) / posts.length) : 0, color: 'text-amber-600' },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
                  <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>

            <Charts posts={posts} />

            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">Recent Posts</h2>
              <span className="text-sm text-slate-500">{posts.length} entries</span>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-pulse">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-slate-200 h-48 rounded-xl"></div>
                ))}
              </div>
            ) : posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...posts].reverse().map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                <p className="text-slate-500">No posts found. Add your first post!</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;