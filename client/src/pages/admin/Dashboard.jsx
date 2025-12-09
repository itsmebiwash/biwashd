import React from 'react';

const Dashboard = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Welcome back, {userInfo.username}!</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-secondary/20 p-6 rounded-xl border border-white/5">
                    <h3 className="text-xl font-bold mb-2">Projects</h3>
                    <p className="text-slate-400">Manage your portfolio items.</p>
                </div>
                <div className="bg-secondary/20 p-6 rounded-xl border border-white/5">
                    <h3 className="text-xl font-bold mb-2">Services</h3>
                    <p className="text-slate-400">Update your service offerings.</p>
                </div>
                <div className="bg-secondary/20 p-6 rounded-xl border border-white/5">
                    <h3 className="text-xl font-bold mb-2">Settings</h3>
                    <p className="text-slate-400">Configure global site settings.</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
