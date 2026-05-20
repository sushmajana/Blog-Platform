// src/components/Navbar.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HiOutlinePencilAlt, HiOutlineUser, HiOutlineLogout,
  HiOutlineViewGrid, HiOutlineMenu, HiX, HiOutlineSearch,
} from 'react-icons/hi';
import { FiFeather } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [dropOpen,    setDropOpen]    = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled,    setScrolled]    = useState(false);
  const dropRef = useRef(null);
  const searchRef = useRef(null);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMenuOpen(false), [location]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-amber-400' : 'text-ink-200 hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-900/95 backdrop-blur-md border-b border-ink-700/80 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center
                            shadow-glow-amber group-hover:scale-105 transition-transform duration-200">
              <FiFeather className="text-ink-950 w-4 h-4" />
            </div>
            <span className="font-display text-xl font-bold text-white">
              Ink<span className="text-amber-400">well</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/"         end className={navLinkClass}>Home</NavLink>
            {isAuthenticated && (
              <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Search */}
            <div ref={searchRef} className="relative">
              <button
                onClick={() => setSearchOpen(p => !p)}
                className="btn-ghost p-2"
                aria-label="Search"
              >
                <HiOutlineSearch className="w-5 h-5" />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-12 w-80 card p-3 animate-scale-in">
                  <form onSubmit={handleSearch} className="flex gap-2">
                    <input
                      autoFocus
                      type="text"
                      placeholder="Search posts…"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="input flex-1 py-2"
                    />
                    <button type="submit" className="btn-primary py-2 px-3">
                      <HiOutlineSearch className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <>
                <Link to="/create" className="btn-primary py-2 text-sm">
                  <HiOutlinePencilAlt className="w-4 h-4" />
                  Write
                </Link>

                {/* Avatar dropdown */}
                <div ref={dropRef} className="relative">
                  <button
                    onClick={() => setDropOpen(p => !p)}
                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-violet-500
                                    flex items-center justify-center text-sm font-bold text-white shadow-md">
                      {user?.username?.[0]?.toUpperCase()}
                    </div>
                  </button>

                  {dropOpen && (
                    <div className="absolute right-0 top-12 w-52 card py-1 animate-scale-in">
                      <div className="px-4 py-3 border-b border-ink-600">
                        <p className="font-semibold text-white text-sm">{user?.username}</p>
                        <p className="text-xs text-ink-300 truncate">{user?.email}</p>
                      </div>
                      <Link to={`/profile/${user?._id}`}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-ink-700 text-sm transition-colors">
                        <HiOutlineUser className="w-4 h-4 text-ink-300" />
                        Profile
                      </Link>
                      <Link to="/dashboard"
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-ink-700 text-sm transition-colors">
                        <HiOutlineViewGrid className="w-4 h-4 text-ink-300" />
                        Dashboard
                      </Link>
                      <div className="border-t border-ink-600 mt-1 pt-1">
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-red-500/10 text-sm
                                     text-red-400 w-full transition-colors"
                        >
                          <HiOutlineLogout className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login"    className="btn-ghost py-2 text-sm">Sign In</Link>
                <Link to="/register" className="btn-primary py-2 text-sm">Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden btn-ghost p-2"
            onClick={() => setMenuOpen(p => !p)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX className="w-6 h-6" /> : <HiOutlineMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-ink-800/95 backdrop-blur-md border-b border-ink-700 animate-fade-in">
          <div className="px-4 py-4 space-y-3">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                placeholder="Search posts…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input flex-1 py-2 text-sm"
              />
              <button type="submit" className="btn-primary py-2 px-3">
                <HiOutlineSearch className="w-4 h-4" />
              </button>
            </form>

            <nav className="flex flex-col gap-1">
              <NavLink to="/" end className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-amber-500/10 text-amber-400' : 'text-ink-200 hover:bg-ink-700'}`}>
                Home
              </NavLink>
              {isAuthenticated && (
                <>
                  <NavLink to="/dashboard" className={({ isActive }) =>
                    `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-amber-500/10 text-amber-400' : 'text-ink-200 hover:bg-ink-700'}`}>
                    Dashboard
                  </NavLink>
                  <Link to="/create"
                        className="px-3 py-2.5 rounded-lg text-sm font-medium text-ink-200 hover:bg-ink-700">
                    Write a Post
                  </Link>
                  <Link to={`/profile/${user?._id}`}
                        className="px-3 py-2.5 rounded-lg text-sm font-medium text-ink-200 hover:bg-ink-700">
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 text-left hover:bg-red-500/10"
                  >
                    Logout
                  </button>
                </>
              )}
              {!isAuthenticated && (
                <>
                  <Link to="/login"    className="px-3 py-2.5 rounded-lg text-sm font-medium text-ink-200 hover:bg-ink-700">Sign In</Link>
                  <Link to="/register" className="btn-primary justify-center mt-2">Get Started</Link>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
