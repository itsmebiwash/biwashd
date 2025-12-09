import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import ImageUpload from '../../components/ImageUpload';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';

const AdminProjects = () => {
    const [projects, setProjects] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentProject, setCurrentProject] = useState({
        title: '', description: '', images: [], videoUrl: '', category: 'Graphics', tags: '', liveLink: '', featured: false
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const { data } = await api.get('/projects');
            setProjects(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await api.delete(`/projects/${id}`);
                setProjects(projects.filter(p => p._id !== id));
            } catch (error) {
                console.error(error);
            }
        }
    };

    const handleEdit = (project) => {
        setCurrentProject({ ...project, tags: project.tags.join(', ') });
        setIsEditing(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const projectData = {
            ...currentProject,
            tags: currentProject.tags.split(',').map(tag => tag.trim())
        };

        try {
            if (currentProject._id) {
                // Update
                const { data } = await api.put(`/projects/${currentProject._id}`, projectData);
                setProjects(projects.map(p => p._id === data._id ? data : p));
            } else {
                // Create
                const { data } = await api.post('/projects', projectData);
                setProjects([data, ...projects]);
            }
            resetForm();
        } catch (error) {
            console.error(error);
            alert('Failed to save project');
        }
    };

    const resetForm = () => {
        setIsEditing(false);
        setCurrentProject({ title: '', description: '', images: [], videoUrl: '', category: 'Graphics', tags: '', liveLink: '', featured: false });
    };

    const handleImageUpload = (url) => {
        setCurrentProject(prev => ({ ...prev, images: [url, ...prev.images] }));
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Manage Projects</h1>
                <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center space-x-2 bg-accent text-primary font-bold px-4 py-2 rounded-lg hover:bg-accent/90"
                >
                    <FaPlus /> <span>New Project</span>
                </button>
            </div>

            {isEditing && (
                <div className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-secondary p-8 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-white/10">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">{currentProject._id ? 'Edit Project' : 'Add New Project'}</h2>
                            <button onClick={resetForm} className="text-slate-400 hover:text-white"><FaTimes size={24} /></button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Title</label>
                                    <input type="text" value={currentProject.title} onChange={e => setCurrentProject({ ...currentProject, title: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Category</label>
                                    <select value={currentProject.category} onChange={e => setCurrentProject({ ...currentProject, category: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2">
                                        <option value="Graphics">Graphics</option>
                                        <option value="Video Editing">Video Editing</option>
                                        <option value="Web Design">Web Design</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Description</label>
                                <textarea value={currentProject.description} onChange={e => setCurrentProject({ ...currentProject, description: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2 h-24" required />
                            </div>

                            {/* Images */}
                            <div>
                                <label className="block text-sm font-medium mb-2">Images</label>
                                <div className="flex flex-wrap gap-4 mb-2">
                                    {currentProject.images.map((img, idx) => (
                                        <div key={idx} className="relative w-20 h-20">
                                            <img src={img} alt="preview" className="w-full h-full object-cover rounded" />
                                            <button
                                                type="button"
                                                onClick={() => setCurrentProject(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }))}
                                                className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 text-white text-xs"
                                            >
                                                <FaTimes />
                                            </button>
                                        </div>
                                    ))}
                                    <ImageUpload onUpload={handleImageUpload} buttonText="Add Image" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Video URL (optional)</label>
                                    <input type="text" value={currentProject.videoUrl} onChange={e => setCurrentProject({ ...currentProject, videoUrl: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Live Demo Link (optional)</label>
                                    <input type="text" value={currentProject.liveLink} onChange={e => setCurrentProject({ ...currentProject, liveLink: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Tags (comma separated)</label>
                                <input type="text" value={currentProject.tags} onChange={e => setCurrentProject({ ...currentProject, tags: e.target.value })} className="w-full bg-primary border border-white/10 rounded p-2" placeholder="minimal, branding, logo" />
                            </div>

                            <div className="flex items-center space-x-2">
                                <input type="checkbox" checked={currentProject.featured} onChange={e => setCurrentProject({ ...currentProject, featured: e.target.checked })} id="featured" />
                                <label htmlFor="featured">Featured Project</label>
                            </div>

                            <button type="submit" className="w-full bg-accent text-primary font-bold py-3 rounded-lg hover:bg-accent/90 transition-colors">
                                {currentProject._id ? 'Update Project' : 'Create Project'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* List */}
            <div className="grid gap-4">
                {projects.map(project => (
                    <div key={project._id} className="bg-secondary/20 p-4 rounded-xl border border-white/5 flex justify-between items-center group hover:bg-secondary/30 transition-colors">
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-slate-700 rounded overflow-hidden">
                                {project.images[0] && <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{project.title}</h3>
                                <div className="text-sm text-slate-400">{project.category}</div>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button onClick={() => handleEdit(project)} className="p-2 text-slate-300 hover:text-accent"><FaEdit size={18} /></button>
                            <button onClick={() => handleDelete(project._id)} className="p-2 text-slate-300 hover:text-red-500"><FaTrash size={18} /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminProjects;
