// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import {
  HiOutlinePencilAlt, HiOutlineTrash, HiOutlineEye, HiOutlineHeart,
  HiOutlinePlus, HiOutlineDocumentText, HiOutlineChartBar,
} from 'react-icons/hi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { LoadingSpinner } from '../components/LoadingScreen';
import Pagination from '../components/Pagination';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate  = useNavigate();
  const [posts,      setPosts]      = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page,       setPage]       = useState(1);
  const [loading,    setLoading]    = useState(true);
  const [stats,      setStats]      = useState({ total: 0, views: 0, likes: 0 });

  useEffect(() => { fetchPosts(); }, [page]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/posts/user/${user._id}`, { params: { page, limit: 8 } });
      setPosts(data.posts);
      setPagination(data.pagination);
      // Aggregate stats
      const allViews = data.posts.reduce((s, p) => s + (p.views || 0), 0);
      const allLikes = data.posts.reduce((s, p) => s + (p.likes?.length || 0), 0);
      setStats({ total: data.pagination.total, views: allViews, likes: allLikes });
    } catch (err) {
      toast.error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this post permanently? This cannot be undone.')) return;
    try {
      await api.delete(`/posts/${id}`);
      toast.success('Post deleted');
      setPosts(posts.filter((p) => p._id !== id));
    } catch (err) {
      toast.error('Failed to delete post');
    }
  };

  const STATS = [
    { label: 'Total Posts',  value: stats.total, icon: HiOutlineDocumentText, color: 'text-amber-400' },
    { label: 'Total Views',  value: stats.views, icon: HiOutlineEye,          color: 'text-violet-400' },
    { label: 'Total Likes',  value: stats.likes, icon: HiOutlineHeart,        color: 'text-rose-400'   },
  ];

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-ink-300 mt-1">Welcome back, <span className="text-amber-400">{user?.username}</span></p>
        </div>
        <Link to="/create" className="btn-primary">
          <HiOutlinePlus className="w-4 h-4" />
          New Post
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {STATS.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-ink-700 flex items-center justify-center ${color}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold font-display text-white">{value.toLocaleString()}</p>
              <p className="text-sm text-ink-300">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Posts table */}
      <div className="card overflow-hidden">
        <div className="p-5 border-b border-ink-700 flex items-center justify-between">
          <h2 className="font-semibold text-white">My Posts</h2>
          <span className="text-xs text-ink-400 bg-ink-700 px-2.5 py-1 rounded-full">
            {pagination?.total || 0} posts
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="lg" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16">
            <HiOutlineDocumentText className="w-12 h-12 mx-auto mb-3 text-ink-600" />
            <p className="text-ink-300 mb-4">You haven't published any posts yet</p>
            <Link to="/create" className="btn-primary">
              <HiOutlinePlus className="w-4 h-4" />
              Write Your First Post
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs text-ink-400 uppercase tracking-wider border-b border-ink-700">
                    <th className="px-5 py-3 font-medium">Title</th>
                    <th className="px-5 py-3 font-medium">Category</th>
                    <th className="px-5 py-3 font-medium">Date</th>
                    <th className="px-5 py-3 font-medium text-center">Views</th>
                    <th className="px-5 py-3 font-medium text-center">Likes</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-700">
                  {posts.map((post) => (
                    <tr key={post._id} className="hover:bg-ink-700/30 transition-colors group">
                      <td className="px-5 py-4">
                        <Link to={`/posts/${post._id}`}
                              className="text-sm font-medium text-white group-hover:text-amber-400
                                         transition-colors line-clamp-1 max-w-xs">
                          {post.title}
                        </Link>
                      </td>
                      <td className="px-5 py-4">
                        <span className="category-badge text-[10px]">{post.category}</span>
                      </td>
                      <td className="px-5 py-4 text-xs text-ink-300 whitespace-nowrap">
                        {format(new Date(post.createdAt), 'MMM d, yyyy')}
                      </td>
                      <td className="px-5 py-4 text-center text-sm text-ink-200">{post.views || 0}</td>
                      <td className="px-5 py-4 text-center text-sm text-rose-400">{post.likes?.length || 0}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${
                          post.published
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-ink-700 text-ink-400 border border-ink-600'
                        }`}>
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => navigate(`/edit/${post._id}`)}
                                  className="p-1.5 text-ink-400 hover:text-amber-400 hover:bg-amber-500/10 rounded-lg transition-colors"
                                  title="Edit">
                            <HiOutlinePencilAlt className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(post._id)}
                                  className="p-1.5 text-ink-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                  title="Delete">
                            <HiOutlineTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden divide-y divide-ink-700">
              {posts.map((post) => (
                <div key={post._id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <Link to={`/posts/${post._id}`}
                            className="text-sm font-medium text-white hover:text-amber-400 line-clamp-2">
                        {post.title}
                      </Link>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-ink-400">
                        <span>{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
                        <span>👁 {post.views || 0}</span>
                        <span>♥ {post.likes?.length || 0}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button onClick={() => navigate(`/edit/${post._id}`)}
                              className="p-2 text-ink-400 hover:text-amber-400 hover:bg-amber-500/10 rounded-lg transition-colors">
                        <HiOutlinePencilAlt className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(post._id)}
                              className="p-2 text-ink-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5">
              <Pagination pagination={pagination} onPageChange={setPage} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
