import { useState } from 'react';
import { useSelector } from 'react-redux';

const ProfilePage = () => {
  const user = useSelector((state) => state.auth.user);
  const [avatar, setAvatar] = useState('');

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-[#111827]/80 p-8 shadow-glow backdrop-blur-xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-6">
            <div className="h-24 w-24 rounded-[34px] bg-slate-800 shadow-inner" />
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Profile</p>
              <h1 className="text-4xl font-semibold">{user?.name || 'Your profile'}</h1>
              <p className="mt-2 text-slate-400">{user?.email}</p>
            </div>
          </div>
          <button className="rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950">
            Save changes
          </button>
        </div>
      </section>

      <section className="rounded-[32px] border border-white/10 bg-[#111827]/80 p-8 shadow-glow backdrop-blur-xl">
        <h2 className="text-2xl font-semibold">Account settings</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <form className="space-y-5 rounded-[32px] border border-white/10 bg-[#0b1523]/95 p-6">
            <label className="block text-sm text-slate-200">
              Display name
              <input className="mt-2 w-full rounded-3xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none" defaultValue={user?.name || ''} />
            </label>
            <label className="block text-sm text-slate-200">
              Avatar image URL
              <input className="mt-2 w-full rounded-3xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none" value={avatar} onChange={(e) => setAvatar(e.target.value)} />
            </label>
            <button className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950">Update profile</button>
          </form>
          <div className="rounded-[32px] border border-white/10 bg-[#0b1523]/95 p-6 text-slate-400">
            <h3 className="text-lg font-semibold text-white">Activity overview</h3>
            <p className="mt-4 leading-7">Save favorite songs, manage playlists, and build your own audio space with personalized recommendations and trending picks.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;
