import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ListingCard from '../components/ListingCard';
import FilterBar from '../components/FilterBar';
import ListingSkeleton from '../components/ListingSkeleton';
import { useLocation } from 'react-router-dom';

const Listings = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("Trending");
    const location = useLocation();

    useEffect(() => {
        const fetchListings = async () => {
            try {
                setLoading(true);
                const searchParams = new URLSearchParams(location.search);
                const searchQuery = searchParams.get("search");

                let url = 'http://localhost:8080/listings';
                const params = {};

                if (searchQuery) {
                    params.search = searchQuery;
                }

                if (selectedCategory && selectedCategory !== "Trending") {
                    params.category = selectedCategory;
                }

                const response = await axios.get(url, { params });
                setListings(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching listings:", err);
                setError("Failed to load listings");
                setLoading(false);
            }
        };

        fetchListings();
    }, [location.search, selectedCategory]);

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 pb-20">
                <FilterBar selectedCategory={selectedCategory} onSelectCategory={handleCategorySelect} />
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <ListingSkeleton key={n} />
                    ))}
                </div>
            </div>
        );
    }
    if (error) return <div className="container mt-32 text-center text-red-500 font-bold">{error}</div>;

    return (
        <div className="container mx-auto px-4 pb-20">
            <FilterBar selectedCategory={selectedCategory} onSelectCategory={handleCategorySelect} />

            {listings.length === 0 ? (
                <div className="text-center mt-20">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">No matches found</h3>
                    <p className="text-gray-500">Try changing your search or category filter.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
                    {listings.map(listing => (
                        <ListingCard key={listing._id} listing={listing} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Listings;
