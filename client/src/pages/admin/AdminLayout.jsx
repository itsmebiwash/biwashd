import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

const AdminLayout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/admin/login');
    };

    return (
        <div className="flex h-screen bg-primary">
            {/* Sidebar */}
            <aside className="w-64 bg-secondary/20 border-r border-white/5 flex flex-col">
                <div className="p-6">
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Admin Panel</h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link to="/admin/dashboard" className="block px-4 py-2 hover:bg-white/5 rounded-lg transition-colors">Dashboard</Link>
                    <Link to="/admin/projects" className="block px-4 py-2 hover:bg-white/5 rounded-lg transition-colors">Projects</Link>
                    <Link to="/admin/services" className="block px-4 py-2 hover:bg-white/5 rounded-lg transition-colors">Services</Link>
                    <Link to="/admin/testimonials" className="block px-4 py-2 hover:bg-white/5 rounded-lg transition-colors">Testimonials</Link>
                    <Link to="/admin/settings" className="block px-4 py-2 hover:bg-white/5 rounded-lg transition-colors">Settings</Link>
                </nav>
                <div className="p-4 border-t border-white/5">
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
