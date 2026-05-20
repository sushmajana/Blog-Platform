// src/components/PostCard.jsx
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { HiOutlineHeart, HiOutlineClock, HiOutlineEye, HiOutlineChatBubbleLeft } from 'react-icons/hi2';
import { HiHeart } from 'react-icons/hi';

// Gradient covers when no image
const GRADIENTS = [
  'from-amber-500/20 to-violet-600/20',
  'from-violet-500/20 to-cyan-500/20',
  'from-cyan-500/20 to-emerald-500/20',
  'from-rose-500/20 to-amber-500/20',
  'from-indigo-500/20 to-purple-600/20',
];

const getGradient = (id) => {
  const idx = id ? id.charCodeAt(id.length - 1) % GRADIENTS.length : 0;
  return GRADIENTS[idx];
};

export default function PostCard({ post, variant = 'default' }) {
  const gradient = getGradient(post._id);
  const readTime = Math.max(1, Math.ceil((post.content?.length || 0) / 1400));

  if (variant === 'featured') {
    return (
      <Link to={`/posts/${post._id}`}
            className="group block card-hover overflow-hidden col-span-full">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Cover */}
          <div className={`relative h-64 md:h-80 bg-gradient-to-br ${gradient} overflow-hidden`}>
            {post.coverImage ? (
              <img src={post.coverImage} alt={post.title}
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-display text-6xl text-white/10 select-none">"</span>
              </div>
            )}
            <div className="absolute top-4 left-4">
              <span className="category-badge">{post.category}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-violet-500
                              flex items-center justify-center text-xs font-bold text-white">
                {post.author?.username?.[0]?.toUpperCase()}
              </div>
              <span className="text-sm text-ink-200">{post.author?.username}</span>
              <span className="text-ink-500 text-xs">·</span>
              <span className="text-xs text-ink-300">
                {format(new Date(post.createdAt), 'MMM d, yyyy')}
              </span>
            </div>

            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3
                           group-hover:text-amber-400 transition-colors duration-200 line-clamp-2">
              {post.title}
            </h2>
            <p className="text-ink-200 text-sm leading-relaxed line-clamp-3 mb-6">
              {post.excerpt}
            </p>

            <div className="flex items-center gap-4 text-xs text-ink-300">
              <span className="flex items-center gap-1">
                <HiOutlineClock className="w-3.5 h-3.5" /> {readTime} min read
              </span>
              <span className="flex items-center gap-1">
                <HiOutlineEye className="w-3.5 h-3.5" /> {post.views || 0}
              </span>
              <span className="flex items-center gap-1">
                <HiOutlineHeart className="w-3.5 h-3.5" /> {post.likes?.length || 0}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags?.slice(0, 3).map((tag) => (
                <span key={tag} className="tag text-xs"># {tag}</span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/posts/${post._id}`}
          className="group block card-hover overflow-hidden flex flex-col">
      {/* Cover image */}
      <div className={`relative h-48 bg-gradient-to-br ${gradient} overflow-hidden flex-shrink-0`}>
        {post.coverImage ? (
          <img src={post.coverImage} alt={post.title}
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-display text-5xl text-white/10 select-none italic">
              {post.title?.[0]}
            </span>
          </div>
        )}
        {post.category && (
          <div className="absolute top-3 left-3">
            <span className="category-badge text-[10px]">{post.category}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Author row */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-violet-500
                          flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
            {post.author?.username?.[0]?.toUpperCase()}
          </div>
          <span className="text-xs text-ink-200 font-medium">{post.author?.username}</span>
          <span className="text-ink-500 text-xs">·</span>
          <span className="text-xs text-ink-300">
            {format(new Date(post.createdAt), 'MMM d, yyyy')}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-bold text-white mb-2 line-clamp-2
                       group-hover:text-amber-400 transition-colors duration-200">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-ink-200 leading-relaxed line-clamp-3 flex-1 mb-4">
          {post.excerpt}
        </p>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="tag py-0.5 text-[10px]"># {tag}</span>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-ink-400 pt-3 border-t border-ink-700">
          <span className="flex items-center gap-1">
            <HiOutlineClock className="w-3.5 h-3.5" /> {readTime} min
          </span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <HiOutlineEye className="w-3.5 h-3.5" /> {post.views || 0}
            </span>
            <span className="flex items-center gap-1 text-amber-500">
              <HiOutlineHeart className="w-3.5 h-3.5" /> {post.likes?.length || 0}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
