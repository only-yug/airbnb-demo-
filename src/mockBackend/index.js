import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { initialListings, initialUser } from './data.js';

// Create a mock instance attached to the global axios instance
const mock = new MockAdapter(axios, { delayResponse: 500 });

// In-memory state for the demo, adding default geometry to prevent ListingMap crashes
let listings = initialListings.map(l => ({
    ...l,
    geometry: l.geometry || { type: "Point", coordinates: [-118.7798, 34.0259] } // Default to Malibu
}));
let currentUser = null; // null means not logged in initially
let bookings = [];

// Helper to generate fake IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// ---------------------------------------------------------
// AUTHENTICATION ROUTES
// ---------------------------------------------------------
mock.onGet('http://localhost:8080/').reply(() => {
    if (currentUser) {
        return [200, { success: true, user: currentUser }];
    }
    return [401, { success: false, message: "Not authenticated" }];
});

mock.onPost('http://localhost:8080/login').reply((config) => {
    // Fake login logic
    const { username, password } = JSON.parse(config.data);
    if (username && password) {
        currentUser = { ...initialUser, username };
        return [200, { success: true, message: `Welcome back, ${username}!` }];
    }
    return [401, { success: false, message: "Invalid credentials" }];
});

mock.onPost('http://localhost:8080/signup').reply((config) => {
    const { username, email, password } = JSON.parse(config.data);
    currentUser = { _id: generateId(), username, email };
    return [200, { success: true, message: "Registration successful!" }];
});

mock.onGet('http://localhost:8080/logout').reply(() => {
    currentUser = null;
    return [200, { success: true, message: "Logged out" }];
});

// ---------------------------------------------------------
// LISTINGS ROUTES
// ---------------------------------------------------------
mock.onGet('http://localhost:8080/listings').reply((config) => {
    const { search, category } = config.params || {};
    let filtered = listings;

    if (search) {
        const query = search.toLowerCase();
        filtered = filtered.filter(l => 
            l.title.toLowerCase().includes(query) || 
            l.location.toLowerCase().includes(query) ||
            l.country.toLowerCase().includes(query)
        );
    }

    if (category && category !== "Trending") {
        filtered = filtered.filter(l => l.category === category);
    }

    return [200, filtered];
});

// Match single listing GET /listings/:id
const singleListingRegex = /^http:\/\/localhost:8080\/listings\/([a-zA-Z0-9-]+)$/;
mock.onGet(singleListingRegex).reply((config) => {
    const match = config.url.match(singleListingRegex);
    const id = match[1];
    
    // Ignore edit route (which is /listings/:id/edit, intercepted below)
    if (id.endsWith('/edit')) return [404];

    const listing = listings.find(l => l._id === id);
    if (listing) {
        return [200, listing];
    }
    return [404, { error: "Listing not found" }];
});

// Edit listing GET /listings/:id/edit
const editListingRegex = /^http:\/\/localhost:8080\/listings\/([a-zA-Z0-9-]+)\/edit$/;
mock.onGet(editListingRegex).reply((config) => {
    const match = config.url.match(editListingRegex);
    const id = match[1];
    const listing = listings.find(l => l._id === id);
    if (listing) return [200, listing];
    return [404, { error: "Listing not found" }];
});

// Create listing POST /listings/go_list
mock.onPost('http://localhost:8080/listings/go_list').reply((config) => {
    if (!currentUser) return [401, { success: false, message: "Must be logged in" }];
    
    // Using FormData or JSON
    let newListing;
    if (config.data instanceof FormData) {
        newListing = {
            title: config.data.get('title'),
            description: config.data.get('description'),
            price: Number(config.data.get('price')),
            location: config.data.get('location'),
            country: config.data.get('country'),
            category: config.data.get('category'),
            // Mock image since we can't upload
            image: { url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" }
        };
    } else {
        newListing = JSON.parse(config.data);
    }

    newListing._id = generateId();
    newListing.owner = currentUser;
    newListing.reviews = [];
    newListing.geometry = { type: "Point", coordinates: [-118.7798, 34.0259] };
    
    listings.push(newListing);
    return [200, { success: true, message: "Listing created" }];
});

// Update listing PATCH /listings/:id
mock.onPatch(singleListingRegex).reply((config) => {
    if (!currentUser) return [401, { success: false, message: "Must be logged in" }];
    const match = config.url.match(singleListingRegex);
    const id = match[1];
    
    let updatedData;
    if (config.data instanceof FormData) {
        updatedData = {
            title: config.data.get('title'),
            description: config.data.get('description'),
            price: Number(config.data.get('price')),
            location: config.data.get('location'),
            country: config.data.get('country'),
            category: config.data.get('category')
        };
    } else {
        updatedData = JSON.parse(config.data);
    }

    const index = listings.findIndex(l => l._id === id);
    if (index !== -1) {
        listings[index] = { ...listings[index], ...updatedData };
        return [200, { success: true, message: "Listing updated" }];
    }
    return [404, { error: "Listing not found" }];
});

// Delete listing DELETE /listings/:id
mock.onDelete(singleListingRegex).reply((config) => {
    if (!currentUser) return [401, { success: false, message: "Must be logged in" }];
    const match = config.url.match(singleListingRegex);
    const id = match[1];
    
    const index = listings.findIndex(l => l._id === id);
    if (index !== -1) {
        listings.splice(index, 1);
        return [200, { success: true, message: "Listing deleted" }];
    }
    return [404, { error: "Listing not found" }];
});

// ---------------------------------------------------------
// REVIEWS ROUTES
// ---------------------------------------------------------
const reviewsRegex = /^http:\/\/localhost:8080\/listings\/([a-zA-Z0-9-]+)\/reviews$/;
mock.onPost(reviewsRegex).reply((config) => {
    if (!currentUser) return [401, { success: false, message: "Must be logged in" }];
    const match = config.url.match(reviewsRegex);
    const id = match[1];
    const { rating, comment } = JSON.parse(config.data);
    
    const listing = listings.find(l => l._id === id);
    if (listing) {
        listing.reviews.push({
            _id: generateId(),
            rating: Number(rating),
            comment,
            author: currentUser
        });
        return [200, { success: true, message: "Review added" }];
    }
    return [404, { error: "Listing not found" }];
});

const deleteReviewRegex = /^http:\/\/localhost:8080\/listings\/([a-zA-Z0-9-]+)\/reviews\/([a-zA-Z0-9-]+)$/;
mock.onDelete(deleteReviewRegex).reply((config) => {
    if (!currentUser) return [401, { success: false, message: "Must be logged in" }];
    const match = config.url.match(deleteReviewRegex);
    const listingId = match[1];
    const reviewId = match[2];
    
    const listing = listings.find(l => l._id === listingId);
    if (listing) {
        const reviewIndex = listing.reviews.findIndex(r => r._id === reviewId);
        if (reviewIndex !== -1) {
            listing.reviews.splice(reviewIndex, 1);
            return [200, { success: true, message: "Review deleted" }];
        }
    }
    return [404, { error: "Review not found" }];
});

// ---------------------------------------------------------
// BOOKINGS ROUTES
// ---------------------------------------------------------
mock.onPost('http://localhost:8080/bookings').reply((config) => {
    if (!currentUser) return [401, { success: false, message: "Must be logged in" }];
    const data = JSON.parse(config.data);
    
    const newBooking = {
        _id: generateId(),
        user: currentUser,
        listing: listings.find(l => l._id === data.listingId) || { _id: data.listingId, title: "Mock Listing", image: { url: "" } },
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        guests: data.guests,
        totalPrice: data.totalPrice,
        createdAt: new Date().toISOString()
    };
    
    bookings.push(newBooking);
    return [200, { success: true, message: "Booking confirmed" }];
});

mock.onGet('http://localhost:8080/bookings').reply((config) => {
    if (!currentUser) return [401, { success: false, message: "Must be logged in" }];
    return [200, bookings];
});

console.log("Mock backend initialized! Intercepting localhost:8080");

export default mock;
