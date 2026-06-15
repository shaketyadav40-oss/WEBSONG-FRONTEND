import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { loginUser } from '../features/auth/authSlice';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(loginUser({ email, password })).unwrap();
      toast.success('Logged in successfully');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Failed to login');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#05070f] px-6 py-10">
      <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-[#08101f]/95 p-10 shadow-glow backdrop-blur-xl">
        <h1 className="mb-2 text-3xl font-semibold">Welcome back</h1>
        <p className="mb-8 text-sm text-slate-400">Sign in to keep the music playing.</p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm text-slate-200">
            Email
            <input
              className="mt-2 w-full rounded-3xl border border-white/10 bg-[#0b1523] px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="block text-sm text-slate-200">
            Password
            <input
              className="mt-2 w-full rounded-3xl border border-white/10 bg-[#0b1523] px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          New to WebSong?{' '}
          <Link to="/register" className="text-cyan-300 hover:text-cyan-200">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
