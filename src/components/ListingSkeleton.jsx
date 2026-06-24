import React from 'react';

const ListingSkeleton = () => {
    return (
        <div className="flex flex-col gap-2">
            <div className="w-full aspect-[20/19] bg-gray-200 rounded-xl animate-pulse"></div>
            <div className="flex justify-between items-center mt-2">
                <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-4 w-12 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse mt-1"></div>
        </div>
    );
};

export default ListingSkeleton;
