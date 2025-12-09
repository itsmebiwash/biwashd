import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import ImageUpload from '../../components/ImageUpload'; // You'll need this if you want client images
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';

const AdminTestimonials = () => {
    const [testimonials, setTestimonials] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentTestimonial, setCurrentTestimonial] = useState({ clientName: '', feedback: '', clientImage: '', projectLink: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTestimonials();
    }, []);

    const fetchTestimonials = async () => {
        try {
            const { data } = await api.get('/testimonials');
            setTestimonials(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this testimonial?')) {
            try {
                await api.delete(`/testimonials/${id}`);
                setTestimonials(testimonials.filter(t => t._id !== id));
            } catch (error) {
                console.error(error);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (currentTestimonial._id) {
                const { data } = await api.put(`/testimonials/${currentTestimonial._id}`, currentTestimonial);
                setTestimonials(testimonials.map(t => t._id === data._id ? data : t));
            } else {
                const { data } = await api.post('/testimonials', currentTestimonial);
                setTestimonials([data, ...testimonials]);
            }
            resetForm();
        } catch (error) {
            console.error(error);
        }
    };

    const resetForm = () => {
        setIsEditing(false);
        setCurrentTestimonial({ clientName: '', feedback: '', clientImage: '', projectLink: '' });
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Manage Testimonials</h1>
                <button onClick={() => setIsEditing(true)} className="flex items-center space-x-2 bg-accent text-primary font-bold px-4 py-2 rounded-lg hover:bg-accent/90">
                    <FaPlus /> <span>New Testimonial</span>
                </button>
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-secondary p-8 rounded-2xl w-full max-w-lg border border-white/10">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">{currentTestimonial._id ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
                            <button onClick={resetForm} className="text-slate-400 hover:text-white"><FaTimes size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Client Name</label>
                                <input type="text" value={currentTestimonial.clientName} onChange={e => setCurrentTestimonial({ ...currentTestimonial, clientName: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Feedback</label>
                                <textarea value={currentTestimonial.feedback} onChange={e => setCurrentTestimonial({ ...currentTestimonial, feedback: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2 h-24" required />
                            </div>

                            {/* Image Upload for Client */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Client Image</label>
                                <div className="flex items-center space-x-4">
                                    {currentTestimonial.clientImage && <img src={currentTestimonial.clientImage} alt="Client" className="w-12 h-12 rounded-full object-cover" />}
                                    <ImageUpload onUpload={(url) => setCurrentTestimonial({ ...currentTestimonial, clientImage: url })} buttonText="Full URL or Upload" />
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-accent text-primary font-bold py-3 rounded-lg hover:bg-accent/90 transition-colors">
                                {currentTestimonial._id ? 'Update Testimonial' : 'Add Testimonial'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {testimonials.map(testimonial => (
                    <div key={testimonial._id} className="bg-secondary/20 p-6 rounded-xl border border-white/5 relative group">
                        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setCurrentTestimonial(testimonial); setIsEditing(true); }} className="text-slate-300 hover:text-accent"><FaEdit /></button>
                            <button onClick={() => handleDelete(testimonial._id)} className="text-slate-300 hover:text-red-500"><FaTrash /></button>
                        </div>
                        <p className="italic text-slate-400 mb-4">"{testimonial.feedback}"</p>
                        <div className="flex items-center space-x-3">
                            {testimonial.clientImage ? (
                                <img src={testimonial.clientImage} alt={testimonial.clientName} className="w-10 h-10 rounded-full object-cover" />
                            ) : (
                                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary font-bold">{testimonial.clientName[0]}</div>
                            )}
                            <div>
                                <div className="font-bold">{testimonial.clientName}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminTestimonials;
