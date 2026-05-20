// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi';
import { FiFeather } from 'react-icons/fi';
import api from '../utils/api';
import PostCard   from '../components/PostCard';
import Sidebar    from '../components/Sidebar';
import Pagination from '../components/Pagination';
import { LoadingSpinner } from '../components/LoadingScreen';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts,      setPosts]      = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading,    setLoading]    = useState(true);
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [filters, setFilters] = useState({
    search:   searchParams.get('search')   || '',
    category: searchParams.get('category') || '',
    page:     parseInt(searchParams.get('page')) || 1,
  });

  useEffect(() => {
    fetchPosts();
  }, [filters]);

  useEffect(() => {
    setSearchInput(searchParams.get('search') || '');
    setFilters({
      search:   searchParams.get('search')   || '',
      category: searchParams.get('category') || '',
      page:     parseInt(searchParams.get('page')) || 1,
    });
  }, [searchParams]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const params = { page: filters.page, limit: 9 };
      if (filters.search)   params.search   = filters.search;
      if (filters.category) params.category = filters.category;

      const { data } = await api.get('/posts', { params });
      setPosts(data.posts);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applySearch = (e) => {
    e.preventDefault();
    const newParams = {};
    if (searchInput.trim()) newParams.search = searchInput.trim();
    if (filters.category) newParams.category = filters.category;
    newParams.page = '1';
    setSearchParams(newParams);
  };

  const clearSearch = () => {
    setSearchInput('');
    const newParams = {};
    if (filters.category) newParams.category = filters.category;
    setSearchParams(newParams);
  };

  const handleCategorySelect = (cat) => {
    const newParams = {};
    if (searchInput.trim()) newParams.search = searchInput.trim();
    if (cat) newParams.category = cat;
    newParams.page = '1';
    setSearchParams(newParams);
  };

  const handlePageChange = (page) => {
    const newParams = {};
    if (filters.search)   newParams.search   = filters.search;
    if (filters.category) newParams.category = filters.category;
    newParams.page = String(page);
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [featured, ...rest] = posts;

  return (
    <div>
      {/* ── Hero ───────────────────────────────────────────── */}
      {!filters.search && !filters.category && filters.page === 1 && (
        <section className="relative overflow-hidden py-20 md:py-28">
          {/* Background decorations */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2" />
            <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl -translate-y-1/2" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 border border-amber-500/20
                            rounded-full text-amber-400 text-sm font-medium mb-6 animate-fade-in">
              <FiFeather className="w-3.5 h-3.5" />
              A place for writers & thinkers
            </div>

            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 animate-slide-up leading-tight">
              Where Stories<br />
              <span className="gradient-text">Come to Life</span>
            </h1>

            <p className="text-lg md:text-xl text-ink-200 mb-10 max-w-2xl mx-auto animate-slide-up"
               style={{ animationDelay: '100ms' }}>
              Discover insightful articles, share your expertise, and connect with a community of curious minds.
            </p>

            {/* Search bar */}
            <form onSubmit={applySearch}
                  className="flex gap-3 max-w-xl mx-auto animate-slide-up"
                  style={{ animationDelay: '200ms' }}>
              <div className="relative flex-1">
                <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                <input
                  type="text"
                  placeholder="Search articles…"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="input pl-10 pr-4"
                />
              </div>
              <button type="submit" className="btn-primary">Search</button>
            </form>

            {/* Stats */}
            <div className="flex items-center justify-center gap-8 mt-12 text-sm text-ink-300
                            animate-fade-in" style={{ animationDelay: '400ms' }}>
              <div className="text-center">
                <p className="text-2xl font-bold font-display text-amber-400">{pagination?.total || '...'}</p>
                <p>Articles</p>
              </div>
              <div className="w-px h-8 bg-ink-700" />
              <div className="text-center">
                <p className="text-2xl font-bold font-display text-amber-400">∞</p>
                <p>Ideas</p>
              </div>
              <div className="w-px h-8 bg-ink-700" />
              <div className="text-center">
                <p className="text-2xl font-bold font-display text-amber-400">Free</p>
                <p>Always</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Main content ────────────────────────────────────── */}
      <div className="page-container">
        {/* Active filters bar */}
        {(filters.search || filters.category) && (
          <div className="flex items-center gap-3 mb-6 flex-wrap animate-fade-in">
            <span className="text-sm text-ink-300">Filtering by:</span>
            {filters.search && (
              <span className="tag flex items-center gap-1.5">
                Search: <strong className="text-white">"{filters.search}"</strong>
                <button onClick={clearSearch} className="hover:text-red-400 ml-1">
                  <HiOutlineX className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.category && (
              <span className="tag flex items-center gap-1.5">
                Category: <strong className="text-white">{filters.category}</strong>
                <button onClick={() => handleCategorySelect('')} className="hover:text-red-400 ml-1">
                  <HiOutlineX className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        )}

        <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
          {/* Posts grid */}
          <div>
            {loading ? (
              <div className="flex justify-center py-20">
                <LoadingSpinner size="lg" />
              </div>
            ) : posts.length === 0 ? (
              <div className="card p-12 text-center">
                <p className="font-display text-2xl text-ink-300 mb-2">No posts found</p>
                <p className="text-ink-400 mb-6">Try adjusting your search or filters</p>
                <Link to="/" className="btn-secondary">Clear Filters</Link>
              </div>
            ) : (
              <>
                {/* Featured post */}
                {featured && filters.page === 1 && !filters.search && !filters.category && (
                  <div className="mb-6 animate-slide-up">
                    <PostCard post={featured} variant="featured" />
                  </div>
                )}

                {/* Post grid */}
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 animate-stagger">
                  {(filters.search || filters.category || filters.page > 1
                    ? posts
                    : rest
                  ).map((post) => (
                    <PostCard key={post._id} post={post} />
                  ))}
                </div>

                <Pagination pagination={pagination} onPageChange={handlePageChange} />
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="hidden lg:block sticky top-24">
            <Sidebar
              onCategorySelect={handleCategorySelect}
              activeCategory={filters.category}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
