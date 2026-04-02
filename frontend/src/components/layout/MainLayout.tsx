import React from 'react';

import { Layout, LogOut, LayoutDashboard, Calendar } from 'lucide-react';
import { Link, useLocation, useNavigate} from 'react-router-dom';

const MainLayout = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token'); 
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col fixed h-full">
                <h1 className="text-2xl font-bold mb-10 flex items-center gap-2">
                    <Layout className="text-indigo-400" /> RoomFlow
                </h1>
                
                <nav className="flex-1 space-y-4">
                    <Link 
                        to="/dashboard" 
                        className={`flex items-center gap-3 p-2 rounded-lg transition ${
                            isActive('/dashboard') ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-slate-800'
                        }`}
                    >
                        <LayoutDashboard size={20} /> Dashboard
                    </Link>
                    
                    <Link 
                        to="/bookings" 
                        className={`flex items-center gap-3 p-2 rounded-lg transition ${
                            isActive('/bookings') ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-slate-800'
                        }`}
                    >
                        <Calendar size={20} /> My Bookings
                    </Link>
                </nav>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 p-2 text-red-400 hover:bg-red-900/20 rounded-lg mt-auto">
                    <LogOut size={20} /> Logout
                </button>
            </aside>

            <main className="flex-1 ml-64 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
};

export default MainLayout;