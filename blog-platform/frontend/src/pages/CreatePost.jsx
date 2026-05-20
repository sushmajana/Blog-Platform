// src/pages/CreatePost.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlinePhotograph, HiOutlineTag, HiOutlineX, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import toast from 'react-hot-toast';
import api from '../utils/api';

const CATEGORIES = ['Technology', 'Science', 'Business', 'Health', 'Lifestyle', 'Travel', 'Food', 'Other'];

export default function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', content: '', excerpt: '', coverImage: '', category: 'Other', tags: [], published: true,
  });
  const [tagInput, setTagInput]   = useState('');
  const [loading,  setLoading]    = useState(false);
  const [preview,  setPreview]    = useState(false);
  const [errors,   setErrors]     = useState({});

  const validate = () => {
    const e = {};
    if (!form.title.trim() || form.title.length < 5) e.title = 'Title must be at least 5 characters';
    if (!form.content.trim() || form.content.length < 20) e.content = 'Content must be at least 20 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const { data } = await api.post('/posts', form);
      toast.success('Post published successfully! 🎉');
      navigate(`/posts/${data.post._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to publish post');
    } finally {
      setLoading(false);
    }
  };

  const addTag = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      const t = tagInput.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
      if (t && !form.tags.includes(t) && form.tags.length < 5) {
        setForm({ ...form, tags: [...form.tags, t] });
      }
      setTagInput('');
    }
  };

  const removeTag = (tag) => setForm({ ...form, tags: form.tags.filter((t) => t !== tag) });

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const wordCount = form.content.trim().split(/\s+/).filter(Boolean).length;
  const readTime  = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="page-container max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-bold text-white">New Post</h1>
        <div className="flex items-center gap-3">
          <button onClick={() => setPreview(p => !p)} className="btn-secondary text-sm">
            {preview ? <><HiOutlineEyeOff className="w-4 h-4" /> Edit</> : <><HiOutlineEye className="w-4 h-4" /> Preview</>}
          </button>
          <button onClick={handleSubmit} disabled={loading} className="btn-primary text-sm">
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-ink-950/30 border-t-ink-950 rounded-full animate-spin" />
                Publishing…
              </span>
            ) : (form.published ? 'Publish Post' : 'Save Draft')}
          </button>
        </div>
      </div>

      {preview ? (
        /* ── PREVIEW ── */
        <div className="card p-8 animate-fade-in">
          {form.coverImage && (
            <img src={form.coverImage} alt="Cover" className="w-full h-64 object-cover rounded-xl mb-6" />
          )}
          <div className="mb-2">
            <span className="category-badge">{form.category}</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-white mb-4">{form.title || 'Your Title Here'}</h1>
          <p className="text-ink-300 text-sm mb-6">{readTime} min read · {wordCount} words</p>
          <div className="divider" />
          <div className="prose-blog whitespace-pre-wrap">{form.content || 'Your content will appear here…'}</div>
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-ink-700">
              {form.tags.map((t) => <span key={t} className="tag"># {t}</span>)}
            </div>
          )}
        </div>
      ) : (
        /* ── EDITOR ── */
        <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in" noValidate>
          {/* Cover image */}
          <div className="card p-5">
            <label className="label flex items-center gap-2">
              <HiOutlinePhotograph className="w-4 h-4 text-amber-400" />
              Cover Image URL (optional)
            </label>
            <input type="url" name="coverImage" value={form.coverImage} onChange={change}
                   placeholder="https://example.com/image.jpg"
                   className="input" />
            {form.coverImage && (
              <img src={form.coverImage} alt="Preview" onError={(e) => e.target.style.display = 'none'}
                   className="mt-3 h-32 w-full object-cover rounded-lg" />
            )}
          </div>

          {/* Title */}
          <div>
            <label className="label">
              Title <span className="text-red-400">*</span>
            </label>
            <input type="text" name="title" value={form.title} onChange={change}
                   placeholder="An Irresistible Article Title…"
                   maxLength={150}
                   className={`input text-xl font-display ${errors.title ? 'border-red-500/70' : ''}`} />
            <div className="flex justify-between mt-1">
              {errors.title
                ? <p className="text-red-400 text-xs">{errors.title}</p>
                : <span />}
              <span className="text-xs text-ink-400">{form.title.length}/150</span>
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label className="label">Excerpt (auto-generated if left empty)</label>
            <textarea name="excerpt" value={form.excerpt} onChange={change}
                      placeholder="A brief description of your post…"
                      rows={2} maxLength={300}
                      className="input resize-none" />
            <p className="text-xs text-ink-400 text-right mt-1">{form.excerpt.length}/300</p>
          </div>

          {/* Category + Tags */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="label">Category</label>
              <select name="category" value={form.category} onChange={change} className="input">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="label flex items-center gap-1.5">
                <HiOutlineTag className="w-3.5 h-3.5" />
                Tags (press Enter to add, max 5)
              </label>
              <div className={`input flex flex-wrap gap-1.5 min-h-[46px] cursor-text ${
                form.tags.length >= 5 ? 'opacity-60' : ''}`}
                   onClick={() => document.getElementById('tag-input')?.focus()}>
                {form.tags.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-500/10
                                           border border-amber-500/20 text-amber-400 text-xs rounded-full">
                    #{t}
                    <button type="button" onClick={() => removeTag(t)} className="hover:text-red-400">
                      <HiOutlineX className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {form.tags.length < 5 && (
                  <input id="tag-input" type="text" value={tagInput}
                         onChange={(e) => setTagInput(e.target.value)}
                         onKeyDown={addTag}
                         placeholder={form.tags.length === 0 ? 'e.g. javascript' : ''}
                         className="flex-1 bg-transparent outline-none text-sm min-w-[80px]" />
                )}
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="label">
              Content <span className="text-red-400">*</span>
            </label>
            <textarea name="content" value={form.content} onChange={change}
                      placeholder="Write your article here… Markdown is supported (headings with #, **bold**, *italic*, > blockquotes, `code`)"
                      rows={18}
                      className={`input resize-y font-mono text-sm leading-relaxed ${errors.content ? 'border-red-500/70' : ''}`} />
            <div className="flex justify-between mt-1">
              {errors.content
                ? <p className="text-red-400 text-xs">{errors.content}</p>
                : <span className="text-xs text-ink-400">{wordCount} words · ~{readTime} min read</span>}
            </div>
          </div>

          {/* Publish toggle */}
          <div className="card p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">
                {form.published ? 'Publish immediately' : 'Save as draft'}
              </p>
              <p className="text-xs text-ink-300 mt-0.5">
                {form.published ? 'Your post will be publicly visible' : 'Only you can see draft posts'}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" name="published" checked={form.published}
                     onChange={change} className="sr-only peer" />
              <div className="w-11 h-6 bg-ink-600 peer-focus:ring-2 peer-focus:ring-amber-500/50
                              rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-amber-500
                              after:content-[''] after:absolute after:top-0.5 after:left-0.5
                              after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Publishing…' : (form.published ? 'Publish Post' : 'Save Draft')}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
