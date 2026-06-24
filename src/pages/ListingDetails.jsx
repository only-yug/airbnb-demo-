import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import ListingMap from '../components/ListingMap';
import ReviewForm from '../components/ReviewForm';
import ReviewList from '../components/ReviewList';
import BookingWidget from '../components/BookingWidget';

const ListingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchListing = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/listings/${id}`);
            setListing(response.data);
            setLoading(false);
        } catch (err) {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchListing();
    }, [id]);

    const handleReviewUpdate = () => {
        fetchListing(); // Re-fetch to show new review
    };

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this listing?")) return;
        try {
            await axios.delete(`http://localhost:8080/listings/${id}`, { withCredentials: true });
            navigate('/listings');
        } catch (err) {
            console.error("Error deleting", err);
        }
    }

    if (loading) return <div className="container text-center mt-4">Loading...</div>;
    if (!listing) return <div className="container text-center mt-4">Listing not found</div>;

    return (
        <div className="container mx-auto max-w-5xl pb-12 animate-fade-in">
            <div className="my-8">
                <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white transition-colors">{listing.title}</h1>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 text-sm">
                    <i className="fa-solid fa-star text-rose-500"></i>
                    <span>New · </span>
                    <span className="font-medium underline">{listing.location}, {listing.country}</span>
                </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-[500px] shadow-lg relative group">
                <img
                    src={listing.image.url}
                    alt={listing.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 mt-10">
                <div className="flex-[2]">
                    <div className="border-b border-gray-200 dark:border-gray-700 pb-8 mb-8">
                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">Hosted by {listing.owner?.username}</h2>
                        <p className="text-gray-500 dark:text-gray-400">2 guests · 1 bedroom · 1 bed · 1 bath</p>
                    </div>
                    <div className="py-8 border-b border-gray-200 dark:border-gray-700">
                        <p className="text-lg leading-relaxed text-gray-800 dark:text-gray-200">{listing.description}</p>
                    </div>

                    {/* Map Section */}
                    <div className="py-8 border-b border-gray-200 dark:border-gray-700">
                        <ListingMap coordinates={listing.geometry.coordinates} location={listing.location} />
                    </div>

                    {/* Reviews Section */}
                    <div className="py-8">
                        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                            <i className="fa-solid fa-star text-rose-500"></i>
                            Reviews
                        </h2>
                        <ReviewList reviews={listing.reviews} onReviewDeleted={handleReviewUpdate} />
                        <ReviewForm onReviewAdded={handleReviewUpdate} />
                    </div>
                </div>

                <div className="flex-1">
                    {user && listing.owner && user._id === listing.owner._id ? (
                        <div className="glass-panel rounded-2xl p-6 sticky top-24">
                            <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Owner Actions</h3>
                            <div className="flex flex-col gap-3">
                                <Link to={`/listings/${id}/edit`} className="block w-full text-center bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/20 text-gray-800 dark:text-white font-semibold py-3 px-4 rounded-lg transition">Edit Listing</Link>
                                <button onClick={handleDelete} className="block w-full bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 font-semibold py-3 px-4 rounded-lg transition">Delete Listing</button>
                            </div>
                        </div>
                    ) : (
                        <BookingWidget listing={listing} user={user} />
                    )}
                </div>
            </div>
        </div>
    );
};

export default ListingDetails;
