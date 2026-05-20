// src/components/Sidebar.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { HiOutlineClock, HiOutlineTag } from 'react-icons/hi';
import api from '../utils/api';

const CATEGORIES = ['Technology', 'Science', 'Business', 'Health', 'Lifestyle', 'Travel', 'Food', 'Other'];

export default function Sidebar({ onCategorySelect, activeCategory }) {
  const [recentPosts, setRecentPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/posts/recent')
      .then(({ data }) => setRecentPosts(data.posts))
      .catch(console.error);
  }, []);

  return (
    <aside className="space-y-6">
      {/* Categories */}
      <div className="card p-5">
        <h3 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
          <HiOutlineTag className="w-4 h-4 text-amber-400" />
          Categories
        </h3>
        <div className="space-y-1">
          <button
            onClick={() => onCategorySelect?.('')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
              !activeCategory
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'text-ink-200 hover:bg-ink-700'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategorySelect?.(cat)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'text-ink-200 hover:bg-ink-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <div className="card p-5">
          <h3 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
            <HiOutlineClock className="w-4 h-4 text-amber-400" />
            Recent Posts
          </h3>
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <Link key={post._id} to={`/posts/${post._id}`}
                    className="group block">
                <h4 className="text-sm font-medium text-ink-100 group-hover:text-amber-400
                               transition-colors duration-200 line-clamp-2 mb-1">
                  {post.title}
                </h4>
                <div className="flex items-center gap-2 text-xs text-ink-400">
                  <span>{post.author?.username}</span>
                  <span>·</span>
                  <span>{format(new Date(post.createdAt), 'MMM d')}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Write CTA */}
      <div className="card p-5 bg-gradient-to-br from-amber-500/10 to-violet-500/10 border-amber-500/20">
        <h3 className="font-display text-lg font-bold text-white mb-2">Share Your Story</h3>
        <p className="text-sm text-ink-200 mb-4">
          Join our community of writers and publish your first post today.
        </p>
        <Link to="/create" className="btn-primary w-full justify-center text-sm">
          Start Writing
        </Link>
      </div>
    </aside>
  );
}
