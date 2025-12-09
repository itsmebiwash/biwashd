import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';

const AdminServices = () => {
    const [services, setServices] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentService, setCurrentService] = useState({ title: '', description: '', icon: '', price: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const { data } = await api.get('/services');
            setServices(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this service?')) {
            try {
                await api.delete(`/services/${id}`);
                setServices(services.filter(s => s._id !== id));
            } catch (error) {
                console.error(error);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (currentService._id) {
                const { data } = await api.put(`/services/${currentService._id}`, currentService);
                setServices(services.map(s => s._id === data._id ? data : s));
            } else {
                const { data } = await api.post('/services', currentService);
                setServices([...services, data]);
            }
            resetForm();
        } catch (error) {
            console.error(error);
        }
    };

    const resetForm = () => {
        setIsEditing(false);
        setCurrentService({ title: '', description: '', icon: '', price: '' });
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Manage Services</h1>
                <button onClick={() => setIsEditing(true)} className="flex items-center space-x-2 bg-accent text-primary font-bold px-4 py-2 rounded-lg hover:bg-accent/90">
                    <FaPlus /> <span>New Service</span>
                </button>
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-secondary p-8 rounded-2xl w-full max-w-lg border border-white/10">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">{currentService._id ? 'Edit Service' : 'Add Service'}</h2>
                            <button onClick={resetForm} className="text-slate-400 hover:text-white"><FaTimes size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Title</label>
                                <input type="text" value={currentService.title} onChange={e => setCurrentService({ ...currentService, title: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea value={currentService.description} onChange={e => setCurrentService({ ...currentService, description: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2 h-24" required />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Icon (Emoji/Class)</label>
                                    <input type="text" value={currentService.icon} onChange={e => setCurrentService({ ...currentService, icon: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2" required placeholder="🎨" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Price</label>
                                    <input type="text" value={currentService.price} onChange={e => setCurrentService({ ...currentService, price: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2" required placeholder="$50+" />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-accent text-primary font-bold py-3 rounded-lg hover:bg-accent/90 transition-colors">
                                {currentService._id ? 'Update Service' : 'Add Service'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {services.map(service => (
                    <div key={service._id} className="bg-secondary/20 p-6 rounded-xl border border-white/5 relative group">
                        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setCurrentService(service); setIsEditing(true); }} className="text-slate-300 hover:text-accent"><FaEdit /></button>
                            <button onClick={() => handleDelete(service._id)} className="text-slate-300 hover:text-red-500"><FaTrash /></button>
                        </div>
                        <div className="text-4xl mb-4">{service.icon}</div>
                        <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                        <p className="text-slate-400 mb-4">{service.description}</p>
                        <div className="font-bold text-accent">{service.price}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminServices;
