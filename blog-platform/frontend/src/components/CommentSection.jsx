// src/components/CommentSection.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format, formatDistanceToNow } from 'date-fns';
import { HiOutlineTrash, HiOutlineChatBubbleLeft, HiOutlinePaperAirplane } from 'react-icons/hi2';
import { HiOutlinePencil } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

export default function CommentSection({ postId }) {
  const { user, isAuthenticated } = useAuth();
  const [comments,    setComments]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [submitting,  setSubmitting]  = useState(false);
  const [content,     setContent]     = useState('');
  const [editingId,   setEditingId]   = useState(null);
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const { data } = await api.get(`/comments/${postId}`);
      setComments(data.comments);
    } catch (err) {
      toast.error('Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await api.post(`/comments/${postId}`, { content });
      setComments([data.comment, ...comments]);
      setContent('');
      toast.success('Comment added!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    if (!confirm('Delete this comment?')) return;
    try {
      await api.delete(`/comments/${commentId}`);
      setComments(comments.filter((c) => c._id !== commentId));
      toast.success('Comment deleted');
    } catch (err) {
      toast.error('Failed to delete comment');
    }
  };

  const startEdit = (comment) => {
    setEditingId(comment._id);
    setEditContent(comment.content);
  };

  const handleEdit = async (commentId) => {
    if (!editContent.trim()) return;
    try {
      const { data } = await api.put(`/comments/${commentId}`, { content: editContent });
      setComments(comments.map((c) => (c._id === commentId ? data.comment : c)));
      setEditingId(null);
      toast.success('Comment updated');
    } catch (err) {
      toast.error('Failed to update comment');
    }
  };

  return (
    <section className="mt-12">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <HiOutlineChatBubbleLeft className="w-5 h-5 text-amber-400" />
        <h2 className="section-title">
          {comments.length} Comment{comments.length !== 1 ? 's' : ''}
        </h2>
      </div>

      {/* Comment form */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="card p-5 mb-8 animate-fade-in">
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-violet-500
                            flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your thoughts…"
                rows={3}
                maxLength={1000}
                className="input resize-none"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-ink-400">{content.length}/1000</span>
                <button
                  type="submit"
                  disabled={submitting || !content.trim()}
                  className="btn-primary py-2 text-sm"
                >
                  <HiOutlinePaperAirplane className="w-4 h-4" />
                  {submitting ? 'Posting…' : 'Post Comment'}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="card p-6 mb-8 text-center">
          <p className="text-ink-200 mb-3">Sign in to join the conversation</p>
          <div className="flex gap-3 justify-center">
            <Link to="/login"    className="btn-secondary text-sm">Sign In</Link>
            <Link to="/register" className="btn-primary text-sm">Register</Link>
          </div>
        </div>
      )}

      {/* Comments list */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card p-5 animate-pulse">
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-full bg-ink-700" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-ink-700 rounded w-1/4" />
                  <div className="h-3 bg-ink-700 rounded w-3/4" />
                  <div className="h-3 bg-ink-700 rounded w-1/2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <div className="text-center py-12 text-ink-300">
          <HiOutlineChatBubbleLeft className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No comments yet. Be the first!</p>
        </div>
      ) : (
        <div className="space-y-4 animate-stagger">
          {comments.map((comment) => (
            <article key={comment._id} className="card p-5">
              <div className="flex gap-3">
                {/* Avatar */}
                <Link to={`/profile/${comment.author?._id}`}>
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-violet-500
                                  flex items-center justify-center text-sm font-bold text-white flex-shrink-0
                                  hover:scale-105 transition-transform">
                    {comment.author?.username?.[0]?.toUpperCase()}
                  </div>
                </Link>

                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <div className="flex items-center gap-2">
                      <Link to={`/profile/${comment.author?._id}`}
                            className="font-semibold text-sm text-white hover:text-amber-400 transition-colors">
                        {comment.author?.username}
                      </Link>
                      <span className="text-xs text-ink-400" title={format(new Date(comment.createdAt), 'PPpp')}>
                        {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                      </span>
                    </div>

                    {/* Actions (own comment) */}
                    {user && user._id === comment.author?._id && (
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {editingId !== comment._id && (
                          <button
                            onClick={() => startEdit(comment)}
                            className="p-1.5 text-ink-400 hover:text-amber-400 hover:bg-ink-700 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <HiOutlinePencil className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(comment._id)}
                          className="p-1.5 text-ink-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <HiOutlineTrash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Content or edit form */}
                  {editingId === comment._id ? (
                    <div className="space-y-2">
                      <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        rows={3}
                        maxLength={1000}
                        className="input resize-none text-sm"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(comment._id)}
                          className="btn-primary py-1.5 text-xs"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="btn-secondary py-1.5 text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-ink-100 leading-relaxed whitespace-pre-wrap">
                      {comment.content}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
