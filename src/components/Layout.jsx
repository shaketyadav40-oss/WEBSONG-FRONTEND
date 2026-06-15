import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import PlayerBar from './PlayerBar';

const Layout = () => (
  <div className="min-h-screen bg-glow-blobs bg-surface text-white">
    <div className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-[300px_1fr] gap-8 px-6 pt-6 pb-32 xl:px-10 xl:pt-8 xl:pb-32 relative">
      <Sidebar />
      <main className="relative rounded-[40px] border border-white/8 glass p-6 shadow-neon backdrop-blur-xl z-10">
        <div className="space-y-10">
          <Outlet />
          <div className="pt-6">
            <PlayerBar />
          </div>
        </div>
      </main>
    </div>
  </div>
);

export default Layout;
