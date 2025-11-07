import React from "react";

export default function SelectionCategoryCard({ category, onClick, isSelected }) {
    return (
        <div
            onClick={onClick}
            className={`relative w-[255px] h-[100px] rounded-xl p-3 shadow-md flex items-center gap-4 cursor-pointer 
                        transition-all duration-200 hover:scale-[1.03] 
                        ${isSelected ? "ring-2 ring-green-400 shadow-lg" : "ring-1 ring-transparent"}`}
            style={{
                backgroundColor: category.bgColor || "#1f2937",
                boxShadow: isSelected
                    ? "0 0 12px rgba(16, 185, 129, 0.6)"
                    : "0 0 5px rgba(0,0,0,0.3)",
            }}
        >
            <div className="shrink-0">
                <img
                    src={category.imageUrl || "https://via.placeholder.com/80"}
                    alt={category.categoryName || "Category"}
                    className="w-20 h-20 object-cover rounded-lg border border-gray-600"
                />
            </div>

            <div className="flex flex-col justify-center flex-1 text-left overflow-hidden">
                <h3
                    className="text-lg font-semibold text-white truncate whitespace-nowrap overflow-hidden max-w-[120px]"
                    title={category.name}
                >
                    {category.name}
                </h3>

                <p className="text-sm text-gray-300">
                    {category.items ? `${category.items} items` : "No items"}
                </p>
            </div>

            {isSelected && (
                <div className="absolute top-2 right-2 w-3 h-3 bg-white rounded-full border border-white shadow-sm"></div>
            )}
        </div>
    );
}
