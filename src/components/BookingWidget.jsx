import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../datepicker-custom.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const BookingWidget = ({ listing, user }) => {
    // Basic date setup
    const initialCheckIn = new Date();
    const initialCheckOut = new Date();
    initialCheckOut.setDate(initialCheckIn.getDate() + 3);

    const [startDate, setStartDate] = useState(initialCheckIn);
    const [endDate, setEndDate] = useState(initialCheckOut);
    const [nights, setNights] = useState(3);
    const [totalPrice, setTotalPrice] = useState(listing.price * 3);
    const navigate = useNavigate();
    const { addToast } = useToast();
    const [excludedDates, setExcludedDates] = useState([]);

    useEffect(() => {
        const fakeBlocked = [];
        const today = new Date();
        for (let i = 0; i < 5; i++) {
            const randomOffset = Math.floor(Math.random() * 60) + 1;
            const blockedStart = new Date(today);
            blockedStart.setDate(today.getDate() + randomOffset);
            const duration = Math.floor(Math.random() * 3) + 2;
            for (let j = 0; j < duration; j++) {
                const date = new Date(blockedStart);
                date.setDate(blockedStart.getDate() + j);
                fakeBlocked.push(date);
            }
        }
        setExcludedDates(fakeBlocked);
    }, []);


    useEffect(() => {
        if (startDate && endDate) {
            const diffTime = endDate - startDate;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            const calculatedNights = diffDays > 0 ? diffDays : 0;
            setNights(calculatedNights);
            setTotalPrice(calculatedNights * listing.price);
        }
    }, [startDate, endDate, listing.price]);

    const onChange = (dates) => {
        const [start, end] = dates;
        setStartDate(start);
        setEndDate(end);
    };

    const handleReserveClick = () => {
        if (!user) {
            addToast("Please log in to reserve this listing.", "info");
            navigate("/login");
            return;
        }

        if (!startDate || !endDate) {
            addToast("Please select check-in and check-out dates.", "error");
            return;
        }

        navigate(`/listings/${listing._id}/book`, {
            state: {
                startDate,
                endDate,
                totalPrice,
                nights,
                guests: 1
            }
        });
    };

    return (
        <div className="glass-panel rounded-2xl p-6 sticky top-24 transition-colors">
            <div className="flex justify-between items-baseline mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    &#8377; {listing.price.toLocaleString("en-IN")}
                    <span className="text-base font-normal text-gray-500 dark:text-gray-300"> / night</span>
                </h2>
            </div>

            {/* Custom Aesthetic Calendar */}
            <div className={`border rounded-xl overflow-hidden mb-6 shadow-sm ${'border-gray-200 dark:border-gray-700'}`}>
                <div className="bg-gray-50 dark:bg-gray-800 p-3 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-center border-b border-gray-200 dark:border-gray-700">
                    Select Your Dates
                </div>
                <div className="p-2 flex justify-center bg-white dark:bg-gray-900">
                    <DatePicker
                        selected={startDate}
                        onChange={onChange}
                        startDate={startDate}
                        endDate={endDate}
                        selectsRange
                        inline
                        minDate={new Date()}
                        excludeDates={excludedDates}
                        monthsShown={1}
                        dateFormat="dd/MM/yyyy"
                    />
                </div>
            </div>

            <button
                onClick={handleReserveClick}
                className="w-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-bold py-3.5 px-4 rounded-xl transform transition hover:scale-[1.02] active:scale-95 mb-4 shadow-lg hover:shadow-rose-500/30"
            >
                Reserve
            </button>

            <div className="text-center text-gray-500 dark:text-gray-400 text-sm mb-6 font-medium">
                You won't be charged yet
            </div>

            {startDate && endDate && (
                <div className="space-y-3 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/10">
                    <div className="flex justify-between text-gray-600 dark:text-gray-300">
                        <span className="underline decoration-dotted">
                            &#8377;{listing.price.toLocaleString("en-IN")} x {nights} nights
                        </span>
                        <span>&#8377; {(listing.price * nights).toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-300">
                        <span className="underline decoration-dotted">Service fee</span>
                        <span>&#8377; 0</span>
                    </div>
                    <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-2"></div>
                    <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                        <span>Total</span>
                        <span>&#8377; {totalPrice.toLocaleString("en-IN")}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingWidget;
