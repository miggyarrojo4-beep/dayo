import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { LogOut, User as UserIcon, LayoutDashboard, Calendar, History } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-lime-500 border-b-4 border-slate-900 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 bg-slate-900 text-lime-400 p-2 px-4 rounded-xl rotate-[-2deg] shadow-lg hover:rotate-0 transition-transform">
              <span className="font-black text-xl italic uppercase leading-none">Dayo's<br/><span className="text-white text-xs">Kitchen & Court</span></span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {user.role === 'admin' ? (
                  <Link to="/admin" className="px-4 py-2 text-sm font-bold text-slate-900 bg-lime-400 rounded-xl hover:bg-white flex items-center gap-2 transition-colors">
                    <LayoutDashboard className="w-4 h-4" /> Admin
                  </Link>
                ) : (
                  <>
                    <Link to="/book" className="px-4 py-2 text-sm font-bold text-white bg-slate-900 rounded-xl shadow-md transform hover:scale-105 flex items-center gap-2 transition-all">
                      <Calendar className="w-4 h-4" /> Book
                    </Link>
                    <Link to="/my-bookings" className="px-4 py-2 text-sm font-bold text-slate-900 bg-lime-400 rounded-xl hover:bg-white flex items-center gap-2 transition-colors">
                      <History className="w-4 h-4" /> My Bookings
                    </Link>
                  </>
                )}
                
                <div className="h-4 w-px bg-slate-900 mx-2" />
                
                <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                  <UserIcon className="w-4 h-4" />
                  <span>{user.name}</span>
                </div>
                
                <button
                  onClick={logout}
                  className="text-slate-700 hover:text-red-600 p-2 rounded-md transition-colors font-bold"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="px-4 py-2 text-sm font-bold text-white bg-slate-900 rounded-xl shadow-md transform hover:scale-105 transition-all"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
