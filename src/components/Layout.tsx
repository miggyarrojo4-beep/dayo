import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-sky-50 flex flex-col font-sans text-slate-800">
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <footer className="bg-slate-900 text-lime-400 py-8 border-t-4 border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm font-black uppercase tracking-wider">
          &copy; {new Date().getFullYear()} Dayo's Kitchen Pickleball Court. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
