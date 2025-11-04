import React from "react";
import { Trash2 } from "lucide-react";

const CategoryCard = ({ category, onDelete }) => {
    return (
        <div className="flex items-center justify-between px-4 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 w-[430px] cursor-pointer "
            style={{ backgroundColor: category.bgColor }}>
            <img
                src={category.imageUrl}
                alt={category.name}
                className="w-20 h-20 rounded-lg object-cover"
            />

            <div className="flex-1 ml-10 text-white">
                <h2 className="font-semibold text-lg">{category.name}</h2>
                <p className="text-sm opacity-90">
                    {category.items} Items
                </p>
            </div>

            <button
                onClick={() => onDelete(category.categoryId)}
                className="bg-red-500 hover:bg-red-600 p-3 rounded-md text-white transition cursor-pointer"
                title="Delete category"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};

export default CategoryCard;
