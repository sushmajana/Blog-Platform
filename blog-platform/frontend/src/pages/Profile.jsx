// src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { HiOutlinePencilAlt, HiOutlineCalendar, HiOutlineDocumentText, HiOutlineCheck, HiOutlineX } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { LoadingSpinner } from '../components/LoadingScreen';
import PostCard from '../components/PostCard';
import Pagination from '../components/Pagination';

export default function Profile() {
  const { userId }           = useParams();
  const { user: me, updateUser, isAuthenticated } = useAuth();
  const isOwn = isAuthenticated && me?._id === userId;

  const [profile,    setProfile]    = useState(null);
  const [posts,      setPosts]      = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page,       setPage]       = useState(1);
  const [loading,    setLoading]    = useState(true);
  const [editing,    setEditing]    = useState(false);
  const [saving,     setSaving]     = useState(false);
  const [editForm,   setEditForm]   = useState({ username: '', bio: '', avatar: '' });

  useEffect(() => { fetchProfile(); }, [userId]);
  useEffect(() => { if (profile) fetchPosts(); }, [profile, page]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      // Re-use auth/me if own profile, else derive from posts author
      if (isOwn) {
        const { data } = await api.get('/auth/me');
        setProfile(data.user);
        setEditForm({ username: data.user.username, bio: data.user.bio || '', avatar: data.user.avatar || '' });
      } else {
        // Fetch a post to get author info (no separate user endpoint needed for public profiles)
        const { data } = await api.get(`/posts/user/${userId}`, { params: { page: 1, limit: 1 } });
        if (data.posts[0]) {
          setProfile(data.posts[0].author);
        } else {
          setProfile({ _id: userId, username: 'Unknown Author' });
        }
      }
    } catch {
      toast.error('Profile not found');
    } finally {
      setLoading(false);
    }
  };

  const fetchPosts = async () => {
    try {
      const { data } = await api.get(`/posts/user/${userId}`, { params: { page, limit: 6 } });
      setPosts(data.posts);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', editForm);
      setProfile(data.user);
      updateUser(data.user);
      setEditing(false);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Profile header */}
      <div className="card p-8 mb-8 relative overflow-hidden animate-fade-in">
        {/* Decorative gradient */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-amber-500/10 to-violet-500/10 rounded-t-2xl" />

        <div className="relative flex flex-col sm:flex-row gap-6 items-start sm:items-end">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 to-violet-500
                          flex items-center justify-center text-4xl font-bold text-white
                          shadow-xl flex-shrink-0">
            {profile?.avatar
              ? <img src={profile.avatar} alt={profile.username}
                     className="w-full h-full object-cover rounded-2xl" />
              : profile?.username?.[0]?.toUpperCase()}
          </div>

          <div className="flex-1 min-w-0">
            {editing ? (
              <div className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="label text-xs">Username</label>
                    <input
                      type="text"
                      value={editForm.username}
                      onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                      className="input py-2 text-sm"
                      maxLength={30}
                    />
                  </div>
                  <div>
                    <label className="label text-xs">Avatar URL</label>
                    <input
                      type="url"
                      value={editForm.avatar}
                      onChange={(e) => setEditForm({ ...editForm, avatar: e.target.value })}
                      className="input py-2 text-sm"
                      placeholder="https://example.com/avatar.jpg"
                    />
                  </div>
                </div>
                <div>
                  <label className="label text-xs">Bio</label>
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    className="input resize-none text-sm"
                    rows={2}
                    maxLength={250}
                    placeholder="Tell us about yourself…"
                  />
                  <p className="text-xs text-ink-400 text-right">{editForm.bio.length}/250</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={handleSave} disabled={saving} className="btn-primary py-2 text-sm">
                    <HiOutlineCheck className="w-4 h-4" />
                    {saving ? 'Saving…' : 'Save'}
                  </button>
                  <button onClick={() => setEditing(false)} className="btn-secondary py-2 text-sm">
                    <HiOutlineX className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="font-display text-2xl font-bold text-white">{profile?.username}</h1>
                    {profile?.bio && (
                      <p className="text-ink-200 text-sm mt-1 leading-relaxed max-w-xl">{profile.bio}</p>
                    )}
                  </div>
                  {isOwn && (
                    <button onClick={() => setEditing(true)} className="btn-secondary py-2 text-sm flex-shrink-0">
                      <HiOutlinePencilAlt className="w-4 h-4" />
                      Edit Profile
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-5 mt-4 text-sm text-ink-300">
                  {profile?.createdAt && (
                    <span className="flex items-center gap-1.5">
                      <HiOutlineCalendar className="w-4 h-4" />
                      Joined {format(new Date(profile.createdAt), 'MMMM yyyy')}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <HiOutlineDocumentText className="w-4 h-4" />
                    {pagination?.total || 0} posts
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Posts section */}
      <div>
        <h2 className="section-title mb-6">
          {isOwn ? 'My Posts' : `Posts by ${profile?.username}`}
        </h2>

        {posts.length === 0 ? (
          <div className="card p-12 text-center">
            <HiOutlineDocumentText className="w-12 h-12 mx-auto mb-3 text-ink-600" />
            <p className="text-ink-300 mb-4">
              {isOwn ? "You haven't written any posts yet." : 'No published posts yet.'}
            </p>
            {isOwn && (
              <Link to="/create" className="btn-primary">
                Write Your First Post
              </Link>
            )}
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-stagger">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
            <Pagination pagination={pagination} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
