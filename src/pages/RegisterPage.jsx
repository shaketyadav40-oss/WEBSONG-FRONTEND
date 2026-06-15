import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { registerUser } from '../features/auth/authSlice';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(registerUser({ name, email, password })).unwrap();
      toast.success('Account created successfully');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Failed to register');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#05070f] px-6 py-10">
      <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-[#08101f]/95 p-10 shadow-glow backdrop-blur-xl">
        <h1 className="mb-2 text-3xl font-semibold">Create your account</h1>
        <p className="mb-8 text-sm text-slate-400">Start building your own curated music experience.</p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm text-slate-200">
            Name
            <input
              className="mt-2 w-full rounded-3xl border border-white/10 bg-[#0b1523] px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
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
            {status === 'loading' ? 'Creating account...' : 'Create account'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-cyan-300 hover:text-cyan-200">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
