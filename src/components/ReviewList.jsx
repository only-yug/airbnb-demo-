import React, { useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useParams } from 'react-router-dom';

const ReviewList = ({ reviews, onReviewDeleted }) => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);

    const handleDelete = async (reviewId) => {
        if (!window.confirm("Delete this review?")) return;
        try {
            await axios.delete(`http://localhost:8080/listings/${id}/reviews/${reviewId}`, { withCredentials: true });
            if (onReviewDeleted) onReviewDeleted();
        } catch (err) {
            console.error("Error deleting review", err);
        }
    };

    if (!reviews || reviews.length === 0) return <p className="text-gray-500 dark:text-gray-400 mt-4 italic">No reviews yet. Be the first to share your experience!</p>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
                <div key={review._id} className="glass-card p-6 rounded-2xl border border-white/40 dark:border-white/10 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                            {review.author?.username?.charAt(0).toUpperCase() || "A"}
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-gray-100 text-base leading-tight">
                                {review.author?.username || "Anonymous"}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-1">
                                <div className="flex text-yellow-400">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <i key={i} className="fa-solid fa-star text-[10px]"></i>
                                    ))}
                                </div>
                                <span className="text-gray-300 dark:text-gray-600">|</span>
                                <span>May 2024</span>
                            </div>
                        </div>
                        {user && review.author && user._id === review.author._id && (
                            <button
                                onClick={() => handleDelete(review._id)}
                                className="ml-auto w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition"
                            >
                                <i className="fa-regular fa-trash-can text-sm"></i>
                            </button>
                        )}
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed pl-1">
                        "{review.comment}"
                    </p>
                </div>
            ))}
        </div>
    );
};

export default ReviewList;
