import React from "react";
import { Trash2 } from "lucide-react";

function ItemCard({ item, onDelete }) {
    return (
        <div className="w-full bg-[#1e1e1e] hover:bg-[#2a2a2a] transition cursor-pointer rounded-xl shadow-lg p-4 flex items-center justify-between gap-4 border border-gray-700 hover:border-yellow-400">
            <div className="shrink-0">
                <img
                    src={item.imgUrl}
                    alt={item.itemName}
                    className="w-20 h-20 rounded-lg object-cover border border-gray-600"
                />
            </div>

            <div className="flex flex-col flex-1 text-white min-w-0">
                <h3
                    className="text-lg font-semibold text-yellow-400 truncate"
                    title={item.itemName}
                >
                    {item.itemName}
                </h3>
                <p className="text-sm text-gray-400 truncate">{item.categoryName}</p>
                <p className="text-base font-semibold mt-1 text-green-400">
                    ₹{item.price.toLocaleString()}
                </p>
            </div>
            <button
                onClick={() => onDelete(item.itemid)}
                className="p-3 bg-red-600 hover:bg-red-700 rounded-lg transition cursor-pointer"
                title="Delete Item"
            >
                <Trash2 className="w-5 h-5 text-white" />
            </button>
        </div>
    );
}

export default ItemCard;
