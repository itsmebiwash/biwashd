import React, { useState } from 'react';
import api from '../utils/api';
import { FaSpinner } from 'react-icons/fa';

const ImageUpload = ({ onUpload, buttonText = "Upload Image" }) => {
    const [uploading, setUploading] = useState(false);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);
        setUploading(true);

        try {
            const { data } = await api.post('/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            onUpload(data);
        } catch (error) {
            console.error('Upload failed', error);
            alert('Image upload failed');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="relative">
            <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="image-upload"
                accept="image/*"
            />
            <label
                htmlFor="image-upload"
                className="cursor-pointer inline-flex items-center px-4 py-2 bg-secondary border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
            >
                {uploading ? <FaSpinner className="animate-spin mr-2" /> : null}
                {uploading ? 'Uploading...' : buttonText}
            </label>
        </div>
    );
};

export default ImageUpload;
