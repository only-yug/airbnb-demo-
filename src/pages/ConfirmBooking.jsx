import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useToast } from "../context/ToastContext";

const ConfirmBooking = () => {
    const { id } = useParams();
    const { state } = useLocation();
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [isProcessing, setIsProcessing] = useState(false);
    const [listing, setListing] = useState(null);

    // Retrieve data passed from BookingWidget
    const { startDate, endDate, totalPrice, nights, guests } = state || {};

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/listings/${id}`);
                setListing(response.data);
            } catch (err) {
                console.error("Failed to fetch listing", err);
            }
        };
        fetchListing();
    }, [id]);

    if (!state || !listing) {
        return <div className="container mx-auto p-10 text-center">Loading booking details...</div>;
    }

    const handlePayment = async () => {
        setIsProcessing(true);
        // Simulate payment delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        try {
            const response = await axios.post(
                "http://localhost:8080/bookings",
                {
                    listingId: listing._id,
                    checkIn: startDate,
                    checkOut: endDate,
                    totalPrice: totalPrice,
                },
                { withCredentials: true }
            );

            if (response.status === 201) {
                addToast("Booking confirmed! Pack your bags.", "success");
                navigate("/bookings");
            }
        } catch (error) {
            console.error("Booking failed:", error);
            const errorMessage = error.response?.data?.details || error.response?.data?.error || "Failed to create booking.";
            addToast(errorMessage, "error");
            setIsProcessing(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl animate-fade-in pb-24">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-4 text-gray-900 dark:text-white">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-white/20 transition">
                    <i className="fa-solid fa-chevron-left text-lg"></i>
                </button>
                Confirm and Pay
            </h1>

            <div className="flex flex-col md:flex-row gap-12">
                {/* Left Column - Payment Form */}
                <div className="md:w-1/2 space-y-8">
                    <section className="glass-panel p-6 rounded-2xl">
                        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Your trip</h2>
                        <div className="flex justify-between py-3 border-b border-gray-200 dark:border-white/10">
                            <strong className="text-gray-700 dark:text-gray-300">Dates</strong>
                            <span className="text-gray-600 dark:text-gray-400">{new Date(startDate).toLocaleDateString()} – {new Date(endDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between py-3 border-b border-gray-200 dark:border-white/10">
                            <strong className="text-gray-700 dark:text-gray-300">Guests</strong>
                            <span className="text-gray-600 dark:text-gray-400">{guests} guest{guests > 1 ? 's' : ''}</span>
                        </div>
                    </section>

                    <section className="glass-panel p-6 rounded-2xl">
                        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Pay with</h2>
                        <div className="border border-gray-300 dark:border-white/20 rounded-xl p-4 space-y-4 bg-white/50 dark:bg-black/20">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center gap-2 font-medium text-gray-800 dark:text-white">
                                    <i className="fa-regular fa-credit-card text-xl"></i> Credit or Debit Card
                                </span>
                                <i className="fa-brands fa-cc-visa text-2xl text-blue-600"></i>
                            </div>
                            <input type="text" placeholder="Card Number" className="w-full border border-gray-300 dark:border-white/10 rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 bg-transparent text-gray-800 dark:text-white" disabled defaultValue="4242 4242 4242 4242" />
                            <div className="flex gap-4">
                                <input type="text" placeholder="Expiration" className="w-1/2 border border-gray-300 dark:border-white/10 rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 bg-transparent text-gray-800 dark:text-white" disabled defaultValue="12/28" />
                                <input type="text" placeholder="CVV" className="w-1/2 border border-gray-300 dark:border-white/10 rounded-lg p-3 outline-none focus:ring-2 focus:ring-rose-500 bg-transparent text-gray-800 dark:text-white" disabled defaultValue="123" />
                            </div>
                        </div>
                    </section>

                    <button
                        onClick={handlePayment}
                        disabled={isProcessing}
                        className="w-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-bold py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition disabled:opacity-70 flex items-center justify-center gap-3 transform hover:-translate-y-1 active:scale-95"
                    >
                        {isProcessing ? (
                            <>
                                <i className="fa-solid fa-circle-notch fa-spin"></i> Processing...
                            </>
                        ) : (
                            <>
                                Confirm and pay <span className="bg-white/20 px-2 py-0.5 rounded text-base">&#8377; {totalPrice.toLocaleString("en-IN")}</span>
                            </>
                        )}
                    </button>
                </div>

                {/* Right Column - Listing Summary */}
                <div className="md:w-1/2">
                    <div className="glass-card p-6 rounded-3xl shadow-lg sticky top-24 border border-white/40 dark:border-white/10">
                        <div className="flex gap-4 mb-6">
                            <img src={listing.image.url} alt={listing.title} className="w-28 h-28 object-cover rounded-xl shadow-md" />
                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 uppercase font-bold">Entire home</p>
                                <h3 className="font-bold text-gray-900 dark:text-white mb-1 leading-tight">{listing.title}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-300"><i className="fa-solid fa-star text-xs text-rose-500"></i> 4.88 (New)</p>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 dark:border-white/10 py-4 space-y-3">
                            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">Price details</h3>
                            <div className="flex justify-between text-gray-600 dark:text-gray-300">
                                <span>&#8377; {listing.price.toLocaleString("en-IN")} x {nights} nights</span>
                                <span>&#8377; {(listing.price * nights).toLocaleString("en-IN")}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-300">
                                <span className="underline decoration-dotted">Service fee</span>
                                <span>&#8377; 0</span>
                            </div>
                        </div>
                        <div className="border-t border-gray-200 dark:border-white/10 pt-4 flex justify-between font-bold text-xl text-gray-900 dark:text-white">
                            <span>Total (INR)</span>
                            <span>&#8377; {totalPrice.toLocaleString("en-IN")}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmBooking;
