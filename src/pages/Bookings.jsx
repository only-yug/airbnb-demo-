import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await axios.get("http://localhost:8080/bookings", {
                    withCredentials: true,
                });
                setBookings(response.data);
            } catch (err) {
                console.error("Error fetching bookings:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8 animate-pulse max-w-5xl">
                <div className="h-8 w-48 bg-gray-200 rounded mb-8"></div>
                <div className="space-y-6">
                    {[1, 2].map((i) => (
                        <div key={i} className="flex flex-col md:flex-row gap-6 border border-gray-200 rounded-2xl p-4">
                            <div className="w-full md:w-64 h-48 bg-gray-200 rounded-xl"></div>
                            <div className="flex-1 py-2 space-y-4">
                                <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
                                <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (bookings.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center max-w-2xl">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className="fa-solid fa-suitcase-rolling text-4xl text-gray-400"></i>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">No trips booked... yet!</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">Time to dust off your bags and start planning your next adventure. Explore our unique stays.</p>
                <Link to="/listings" className="inline-flex items-center justify-center bg-rose-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-rose-700 transition transform hover:scale-105 active:scale-95 shadow-lg shadow-rose-200">
                    Start exploring
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl animate-fade-in pb-24">
            <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white flex items-center gap-3">
                <i className="fa-solid fa-plane-departure text-rose-500"></i>
                Your Adventures
            </h1>
            <div className="space-y-8">
                {bookings.map((booking) => (
                    <div key={booking._id} className="glass-card p-0 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row shadow-lg border border-white/40 dark:border-white/10 group">
                        {/* Image Section */}
                        <div className="w-full md:w-80 h-64 shrink-0 relative overflow-hidden">
                            <Link to={`/listings/${booking.listing._id}`}>
                                <img
                                    src={booking.listing.image.url}
                                    alt={booking.listing.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                                <div className="absolute bottom-4 left-4 text-white">
                                    <h3 className="text-lg font-bold truncate pr-4">{booking.listing.title}</h3>
                                    <p className="text-sm font-medium opacity-90"><i className="fa-solid fa-location-dot text-rose-400 mr-1"></i> {booking.listing.location}</p>
                                </div>
                            </Link>
                        </div>

                        {/* Details Section */}
                        <div className="flex-1 p-6 flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                                        <i className="fa-solid fa-circle-check"></i> Confirmed
                                    </div>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm">Booking ID: <span className="font-mono text-gray-700 dark:text-gray-300">#{booking._id.slice(-6).toUpperCase()}</span></p>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-gray-400 uppercase font-bold">Total Paid</div>
                                    <div className="text-2xl font-bold text-gray-900 dark:text-white">&#8377; {booking.totalPrice.toLocaleString("en-IN")}</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mb-6">
                                <div className="bg-gray-50 dark:bg-white/5 p-3 rounded-2xl border border-gray-100 dark:border-white/5 text-center">
                                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Check-in</span>
                                    <span className="text-lg font-bold text-gray-900 dark:text-white block leading-none">
                                        {new Date(booking.checkIn).getDate()}
                                    </span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase">{new Date(booking.checkIn).toLocaleDateString("en-US", { month: 'short' })}</span>
                                </div>
                                <div className="bg-gray-50 dark:bg-white/5 p-3 rounded-2xl border border-gray-100 dark:border-white/5 text-center">
                                    <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Check-out</span>
                                    <span className="text-lg font-bold text-gray-900 dark:text-white block leading-none">
                                        {new Date(booking.checkOut).getDate()}
                                    </span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase">{new Date(booking.checkOut).toLocaleDateString("en-US", { month: 'short' })}</span>
                                </div>
                                <div className="bg-rose-50 dark:bg-rose-900/10 p-3 rounded-2xl border border-rose-100 dark:border-rose-500/20 text-center relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-1 opacity-20"><i className="fa-regular fa-clock text-rose-500 text-2xl"></i></div>
                                    <span className="block text-[10px] font-bold text-rose-400 uppercase tracking-widest mb-1">Nights</span>
                                    <span className="text-lg font-bold text-rose-600 dark:text-rose-400 block leading-none">
                                        {Math.ceil(Math.abs(new Date(booking.checkOut) - new Date(booking.checkIn)) / (1000 * 60 * 60 * 24))}
                                    </span>
                                    <span className="text-xs text-rose-500/80 font-medium uppercase">Duration</span>
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t border-gray-100 dark:border-white/10">
                                <Link
                                    to={`/listings/${booking.listing._id}`}
                                    className="bg-gray-900 dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl text-sm font-bold hover:bg-black dark:hover:bg-gray-200 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 transform hover:-translate-y-0.5 active:scale-95"
                                >
                                    View Details <i className="fa-solid fa-arrow-right-long"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Bookings;
