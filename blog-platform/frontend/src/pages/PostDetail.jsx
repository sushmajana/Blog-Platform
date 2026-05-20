// src/pages/PostDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import {
  HiOutlineHeart, HiHeart, HiOutlinePencilAlt, HiOutlineTrash,
  HiOutlineEye, HiOutlineClock, HiOutlineArrowLeft, HiOutlineShare,
} from 'react-icons/hi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { LoadingSpinner } from '../components/LoadingScreen';
import CommentSection from '../components/CommentSection';

// Minimal markdown → HTML renderer (no external dep)
function renderMarkdown(text) {
  if (!text) return '';
  return text
    .replace(/^### (.+)$/gm,    '<h3>$1</h3>')
    .replace(/^## (.+)$/gm,     '<h2>$1</h2>')
    .replace(/^# (.+)$/gm,      '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g,  '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g,      '<em>$1</em>')
    .replace(/`([^`]+)`/g,      '<code>$1</code>')
    .replace(/^> (.+)$/gm,      '<blockquote>$1</blockquote>')
    .replace(/^---$/gm,         '<hr />')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\n\n/g,           '</p><p>')
    .replace(/^/,               '<p>')
    .replace(/$/,               '</p>');
}

export default function PostDetail() {
  const { id }   = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [post,    setPost]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked,   setLiked]   = useState(false);
  const [likes,   setLikes]   = useState(0);
  const [liking,  setLiking]  = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/posts/${id}`);
      setPost(data.post);
      setLiked(data.liked);
      setLikes(data.post.likes?.length || 0);
    } catch (err) {
      toast.error('Post not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) { toast.error('Sign in to like posts'); return; }
    if (liking) return;
    setLiking(true);
    // Optimistic update
    setLiked(p => !p);
    setLikes(p => liked ? p - 1 : p + 1);
    try {
      const { data } = await api.post(`/posts/${id}/like`);
      setLiked(data.liked);
      setLikes(data.likesCount);
    } catch {
      // Revert
      setLiked(p => !p);
      setLikes(p => liked ? p + 1 : p - 1);
    } finally {
      setLiking(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this post permanently?')) return;
    try {
      await api.delete(`/posts/${id}`);
      toast.success('Post deleted');
      navigate('/dashboard');
    } catch {
      toast.error('Failed to delete post');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!post) return null;

  const isAuthor   = user && user._id === post.author?._id;
  const readTime   = Math.max(1, Math.ceil((post.content?.length || 0) / 1400));
  const htmlContent = renderMarkdown(post.content);

  return (
    <div className="page-container max-w-4xl">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="btn-ghost mb-6 -ml-2"
      >
        <HiOutlineArrowLeft className="w-4 h-4" />
        Back
      </button>

      <article className="animate-fade-in">
        {/* Cover image */}
        {post.coverImage && (
          <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden mb-8">
            <img
              src={post.coverImage} alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
          </div>
        )}

        {/* Category + Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="category-badge">{post.category}</span>
          {post.tags?.map((tag) => (
            <Link key={tag} to={`/?tag=${tag}`} className="tag text-xs">#{tag}</Link>
          ))}
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
          {post.title}
        </h1>

        {/* Meta row */}
        <div className="flex items-center justify-between gap-4 flex-wrap mb-8">
          <div className="flex items-center gap-3">
            {/* Author avatar */}
            <Link to={`/profile/${post.author?._id}`}>
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-violet-500
                              flex items-center justify-center text-base font-bold text-white
                              hover:scale-105 transition-transform shadow-md">
                {post.author?.username?.[0]?.toUpperCase()}
              </div>
            </Link>
            <div>
              <Link to={`/profile/${post.author?._id}`}
                    className="font-semibold text-white hover:text-amber-400 transition-colors">
                {post.author?.username}
              </Link>
              <div className="flex items-center gap-3 text-xs text-ink-300 mt-0.5">
                <span>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</span>
                <span className="flex items-center gap-1">
                  <HiOutlineClock className="w-3 h-3" /> {readTime} min read
                </span>
                <span className="flex items-center gap-1">
                  <HiOutlineEye className="w-3 h-3" /> {post.views} views
                </span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            {/* Like */}
            <button
              onClick={handleLike}
              disabled={liking}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-medium
                          transition-all duration-200 ${
                liked
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20'
                  : 'bg-ink-700 border-ink-500 text-ink-200 hover:border-rose-500/30 hover:text-rose-400'
              }`}
            >
              {liked
                ? <HiHeart       className="w-4 h-4 text-rose-400" />
                : <HiOutlineHeart className="w-4 h-4" />}
              {likes}
            </button>

            {/* Share */}
            <button onClick={handleShare} className="btn-secondary py-2 text-sm">
              <HiOutlineShare className="w-4 h-4" />
              Share
            </button>

            {/* Author-only actions */}
            {isAuthor && (
              <>
                <Link to={`/edit/${post._id}`} className="btn-secondary py-2 text-sm">
                  <HiOutlinePencilAlt className="w-4 h-4" />
                  Edit
                </Link>
                <button onClick={handleDelete} className="btn-danger py-2 text-sm">
                  <HiOutlineTrash className="w-4 h-4" />
                  Delete
                </button>
              </>
            )}
          </div>
        </div>

        <div className="divider" />

        {/* Post content */}
        <div
          className="prose-blog mt-8"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        <div className="divider" />

        {/* Author bio card */}
        <div className="card p-6 flex gap-4 items-start mt-8">
          <Link to={`/profile/${post.author?._id}`}>
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400 to-violet-500
                            flex items-center justify-center text-xl font-bold text-white flex-shrink-0
                            hover:scale-105 transition-transform shadow-md">
              {post.author?.username?.[0]?.toUpperCase()}
            </div>
          </Link>
          <div>
            <p className="text-xs text-ink-400 uppercase tracking-wider mb-1">Written by</p>
            <Link to={`/profile/${post.author?._id}`}
                  className="font-display text-lg font-bold text-white hover:text-amber-400 transition-colors">
              {post.author?.username}
            </Link>
            {post.author?.bio && (
              <p className="text-sm text-ink-200 mt-1 leading-relaxed">{post.author.bio}</p>
            )}
          </div>
        </div>

        {/* Comments */}
        <CommentSection postId={id} />
      </article>
    </div>
  );
}
