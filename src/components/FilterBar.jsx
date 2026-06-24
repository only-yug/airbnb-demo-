import React from 'react';

const categories = [
    { label: "Trending", icon: "fire" },
    { label: "Rooms", icon: "bed" },
    { label: "Iconic Cities", icon: "city" },
    { label: "Mountains", icon: "mountain" },
    { label: "Castles", icon: "chess-rook" },
    { label: "Amazing Pools", icon: "water" },
    { label: "Camping", icon: "campground" },
    { label: "Farms", icon: "tractor" },
    { label: "Arctic", icon: "snowflake" },
    { label: "Beach", icon: "umbrella-beach" },
];

const FilterBar = ({ selectedCategory, onSelectCategory }) => {
    return (
        <div className="flex gap-4 overflow-x-auto pb-6 pt-2 no-scrollbar px-4 items-center md:justify-center">
            {categories.map((cat) => (
                <div
                    key={cat.label}
                    onClick={() => onSelectCategory(cat.label)}
                    className={`
                        flex flex-col items-center gap-2 min-w-[64px] cursor-pointer group transition-all duration-300
                        ${selectedCategory === cat.label ? 'opacity-100 scale-110' : 'opacity-60 hover:opacity-100 dark:opacity-50 dark:hover:opacity-100'}
                    `}
                >
                    <div className={`
                        p-3 rounded-full transition-all duration-300
                        ${selectedCategory === cat.label
                            ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                            : 'bg-white/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 text-gray-600 dark:text-gray-300'
                        }
                    `}>
                        <i className={`fa-solid fa-${cat.icon} text-xl`}></i>
                    </div>
                    <span className={`text-xs font-medium whitespace-nowrap transition-colors ${selectedCategory === cat.label ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-500 dark:text-gray-400'}`}>
                        {cat.label}
                    </span>
                </div>
            ))}
        </div>
    );
};

// Add styles to hide scrollbar but keep functionality
const style = document.createElement('style');
style.textContent = `
    .no-scrollbar::-webkit-scrollbar {
        display: none;
    }
    .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
`;
document.head.appendChild(style);

export default FilterBar;
