import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const ReviewForm = ({ onReviewAdded }) => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const { addToast } = useToast();
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [hover, setHover] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://localhost:8080/listings/${id}/reviews`,
                { review: { rating, comment } },
                { withCredentials: true }
            );
            setComment('');
            setRating(5);
            addToast("Review submitted successfully!", "success");
            if (onReviewAdded) onReviewAdded();
        } catch (err) {
            console.error("Error submitting review", err);
            addToast("Failed to submit review", "error");
        }
    };

    if (!user) return (
        <div className="glass-panel p-6 rounded-2xl text-center mt-8">
            <p className="text-gray-600 dark:text-gray-300">
                Please <a href="/login" className="text-rose-500 font-bold hover:underline">log in</a> to leave a review.
            </p>
        </div>
    );

    return (
        <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-3xl mt-12 animate-fade-in shadow-lg">
            <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
                <i className="fa-regular fa-comment-dots text-rose-500"></i>
                Rate your experience
            </h3>

            <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Rating</label>
                <div className="flex gap-2">
                    {[...Array(5)].map((_, i) => {
                        const ratingValue = i + 1;
                        return (
                            <label key={i} className="cursor-pointer group">
                                <input
                                    type="radio"
                                    name="rating"
                                    value={ratingValue}
                                    onClick={() => setRating(ratingValue)}
                                    className="hidden"
                                />
                                <i
                                    className={`fa-solid fa-star text-2xl transition-transform duration-200 group-hover:scale-125 ${ratingValue <= (hover || rating)
                                            ? 'text-yellow-400 drop-shadow-md'
                                            : 'text-gray-300 dark:text-gray-600'
                                        }`}
                                    onMouseEnter={() => setHover(ratingValue)}
                                    onMouseLeave={() => setHover(null)}
                                ></i>
                            </label>
                        );
                    })}
                </div>
            </div>

            <div className="mb-6">
                <label htmlFor="comment" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Comments
                </label>
                <textarea
                    id="comment"
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all resize-none text-gray-800 dark:text-white placeholder-gray-400"
                    placeholder="Share your thoughts..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                ></textarea>
            </div>

            <button
                type="submit"
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-rose-500/30 transform transition hover:-translate-y-1 hover:shadow-xl active:scale-95"
            >
                Submit Review
            </button>
        </form>
    );
};

export default ReviewForm;
