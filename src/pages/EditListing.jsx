import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditListing = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        location: '',
        country: '',
        image: null,
        originalImageUrl: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/listings/${id}/edit`);
                const listing = response.data;
                setFormData({
                    title: listing.title,
                    description: listing.description,
                    price: listing.price,
                    location: listing.location,
                    country: listing.country,
                    originalImageUrl: listing.image.url
                });
                setLoading(false);
            } catch (err) {
                setLoading(false);
            }
        };
        fetchListing();
    }, [id]);

    const handleChange = (e) => {
        if (e.target.name === 'image') {
            setFormData({ ...formData, image: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('listing[title]', formData.title);
        data.append('listing[description]', formData.description);
        data.append('listing[price]', formData.price);
        data.append('listing[location]', formData.location);
        data.append('listing[country]', formData.country);
        if (formData.image) {
            data.append('listing[image]', formData.image);
        }

        try {
            await axios.patch(`http://localhost:8080/listings/${id}`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
                withCredentials: true
            });
            navigate(`/listings/${id}`);
        } catch (error) {
            console.error("Error updating listing", error);
            alert("Failed to update listing.");
        }
    };

    if (loading) return <div className="container text-center mt-4">Loading...</div>;

    return (
        <div className="min-h-screen py-12 animate-fade-in pb-24">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="glass-panel p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">

                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Edit your listing</h2>
                        <p className="text-gray-500 dark:text-gray-400">Update your property details</p>
                    </div>

                    <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-8">

                        {/* Title Section */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Properties Title</label>
                            <input
                                type="text"
                                name="title"
                                className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-gray-800 dark:text-white placeholder-gray-400"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Description Section */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Description</label>
                            <textarea
                                name="description"
                                className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-gray-800 dark:text-white placeholder-gray-400 min-h-[150px] resize-y"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Current Image Preview */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Current Image</label>
                            <div className="p-2 bg-gray-100 dark:bg-white/5 rounded-xl inline-block">
                                <img src={formData.originalImageUrl} alt="Original" className="h-32 w-auto rounded-lg object-cover shadow-sm" />
                            </div>
                        </div>

                        {/* Image Upload */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Upload New Image</label>
                            <div className="relative border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group cursor-pointer">
                                <input
                                    type="file"
                                    name="image"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    onChange={handleChange}
                                />
                                <div className="space-y-2">
                                    <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto text-rose-500">
                                        <i className="fa-solid fa-cloud-arrow-up text-xl"></i>
                                    </div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                                        {formData.image ? (
                                            <span className="text-rose-500">{formData.image.name}</span>
                                        ) : (
                                            <span>Click to upload new image (optional)</span>
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Price & Country Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Price per Night</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">&#8377;</span>
                                    <input
                                        type="number"
                                        name="price"
                                        className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-gray-800 dark:text-white"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Country</label>
                                <div className="relative">
                                    <i className="fa-solid fa-earth-americas absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                    <input
                                        type="text"
                                        name="country"
                                        className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-gray-800 dark:text-white"
                                        value={formData.country}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Location */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 dark:text-gray-300 ml-1">Location</label>
                            <div className="relative">
                                <i className="fa-solid fa-location-dot absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                                <input
                                    type="text"
                                    name="location"
                                    className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all text-gray-800 dark:text-white"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-rose-500/30 transform transition hover:-translate-y-1 active:scale-95 text-lg mt-8"
                        >
                            Save Changes
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditListing;
