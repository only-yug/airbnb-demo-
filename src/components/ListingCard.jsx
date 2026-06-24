import React from 'react';
import { Link } from 'react-router-dom';

const ListingCard = ({ listing }) => {
    return (
        <Link to={`/listings/${listing._id}`} className="block group">
            <div className="glass-card rounded-2xl p-3 h-full hover:shadow-xl transition-all duration-300 relative">
                <div className="card-image-wrapper aspect-[4/3] rounded-xl overflow-hidden mb-3 relative">
                    <img
                        src={listing.image.url}
                        alt={listing.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-3 right-3 z-10">
                        <i className="fa-regular fa-heart text-white text-xl drop-shadow-md hover:text-rose-500 transition cursor-pointer"></i>
                    </div>
                </div>

                <div className="px-1">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-gray-900 dark:text-gray-100 truncate pr-2">{listing.title}</h3>
                        <div className="flex items-center gap-1 text-sm font-medium">
                            <i className="fa-solid fa-star text-xs text-rose-500"></i>
                            <span className="dark:text-gray-200">
                                {listing.reviews && listing.reviews.length > 0
                                    ? (listing.reviews.reduce((acc, curr) => acc + curr.rating, 0) / listing.reviews.length).toFixed(1)
                                    : "New"}
                            </span>
                        </div>
                    </div>

                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 truncate">{listing.location}, {listing.country}</p>

                    <div className="flex items-baseline gap-1">
                        <span className="font-bold text-lg dark:text-white">&#8377; {listing.price.toLocaleString("en-IN")}</span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">/ night</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ListingCard;
