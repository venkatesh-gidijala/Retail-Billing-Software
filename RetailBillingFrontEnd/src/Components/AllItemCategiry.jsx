import React from "react";
// o                    
export default function AllItemCategiry({ category, onClick, isSelected }) {
    return (
        <div
            onClick={onClick}
            className={`cursor-pointer flex items-center justify-center px-4 py-3 rounded-lg
                text-white font-medium text-sm transition-all duration-200 min-w-[120px]
                ${isSelected
                    ? "bg-green-600 scale-105 shadow-md"
                    : "bg-gray-700 hover:bg-gray-600 hover:scale-105"
                }`}
        >
            {category.categoryName}
        </div>
    );
}
