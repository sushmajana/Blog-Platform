// src/pages/Register.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HiOutlineMail, HiOutlineLockClosed, HiOutlineUser,
  HiOutlineEye, HiOutlineEyeOff, HiCheckCircle,
} from 'react-icons/hi';
import { FiFeather } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const PERKS = [
  'Write and publish unlimited posts',
  'Engage via comments',
  'Like and bookmark articles',
  'Build your author profile',
];

export default function Register() {
  const { register } = useAuth();
  const navigate     = useNavigate();
  const [form,    setForm]    = useState({ username: '', email: '', password: '', confirm: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState({});

  const validate = () => {
    const e = {};
    if (!form.username || form.username.length < 3)
      e.username = 'Username must be at least 3 characters';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email))
      e.email = 'Enter a valid email';
    if (!form.password || form.password.length < 6)
      e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm)
      e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register(form.username, form.email, form.password);
      toast.success('Account created! Welcome to Inkwell 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6)  s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][strength];
  const strengthColor = ['', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-emerald-400'][strength];

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center relative animate-slide-up">
        {/* Left – value prop */}
        <div className="hidden md:block">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center shadow-glow-amber">
              <FiFeather className="text-ink-950 w-5 h-5" />
            </div>
            <span className="font-display text-2xl font-bold text-white">
              Ink<span className="text-amber-400">well</span>
            </span>
          </Link>

          <h2 className="font-display text-4xl font-bold text-white mb-4 leading-tight">
            Your voice,<br />
            <span className="gradient-text">amplified.</span>
          </h2>
          <p className="text-ink-200 leading-relaxed mb-8">
            Join thousands of writers sharing ideas, stories, and expertise on Inkwell.
          </p>

          <ul className="space-y-3">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-ink-200 text-sm">
                <HiCheckCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        {/* Right – form */}
        <div>
          <div className="text-center md:hidden mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center">
                <FiFeather className="text-ink-950 w-4 h-4" />
              </div>
              <span className="font-display text-xl font-bold text-white">
                Ink<span className="text-amber-400">well</span>
              </span>
            </Link>
            <h1 className="font-display text-2xl font-bold text-white">Create your account</h1>
          </div>
          <div className="hidden md:block mb-6">
            <h1 className="font-display text-2xl font-bold text-white">Create your account</h1>
            <p className="text-ink-300 text-sm mt-1">Free forever. No credit card needed.</p>
          </div>

          <div className="card p-7">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Username */}
              <div>
                <label className="label">Username</label>
                <div className="relative">
                  <HiOutlineUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input type="text" name="username" value={form.username} onChange={change}
                         placeholder="yourname" maxLength={30}
                         className={`input pl-11 ${errors.username ? 'border-red-500/70' : ''}`} />
                </div>
                {errors.username && <p className="text-red-400 text-xs mt-1">{errors.username}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="label">Email</label>
                <div className="relative">
                  <HiOutlineMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input type="email" name="email" value={form.email} onChange={change}
                         placeholder="you@example.com"
                         className={`input pl-11 ${errors.email ? 'border-red-500/70' : ''}`} />
                </div>
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input type={showPwd ? 'text' : 'password'} name="password"
                         value={form.password} onChange={change}
                         placeholder="Min. 6 characters"
                         className={`input pl-11 pr-11 ${errors.password ? 'border-red-500/70' : ''}`} />
                  <button type="button" onClick={() => setShowPwd(p => !p)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-200">
                    {showPwd ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                  </button>
                </div>
                {form.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1,2,3,4,5].map((i) => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          i <= strength ? strengthColor : 'bg-ink-700'}`} />
                      ))}
                    </div>
                    <p className="text-xs text-ink-400">{strengthLabel}</p>
                  </div>
                )}
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
              </div>

              {/* Confirm password */}
              <div>
                <label className="label">Confirm Password</label>
                <div className="relative">
                  <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-400" />
                  <input type={showPwd ? 'text' : 'password'} name="confirm"
                         value={form.confirm} onChange={change}
                         placeholder="Repeat password"
                         className={`input pl-11 ${errors.confirm ? 'border-red-500/70' : ''}`} />
                </div>
                {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm}</p>}
              </div>

              <button type="submit" disabled={loading}
                      className="btn-primary w-full justify-center py-3 mt-2">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-ink-950/30 border-t-ink-950 rounded-full animate-spin" />
                    Creating account…
                  </span>
                ) : 'Create Account'}
              </button>
            </form>
          </div>

          <p className="text-center text-ink-300 text-sm mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-amber-400 hover:text-amber-300 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
