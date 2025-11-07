import React from "react";
import { Plus, ShoppingCart } from "lucide-react";
import { categoryState } from "../Context/Appcontext";

export default function ItemCartCard({ item }) {
    const { AddToCart } = categoryState();
    const handleAddToCart = () => {
        AddToCart({
            itemId: item.itemid,
            itemName: item.itemName,
            price: item.price,
            Quantity: 1,
        });
    };

    return (
        <div className="flex items-center justify-between bg-[#1e1e1e] border border-gray-400 rounded-xl p-4 shadow-md hover:bg-black transition-all duration-200">
            <div className="flex items-center gap-4">
                <div className="relative">
                    <img
                        src={item.imgUrl}
                        alt={item.itemName}
                        className="w-24 h-24 object-cover rounded-lg border border-gray-700 shadow"
                    />
                </div>

                <div>
                    <h3 className="text-lg font-semibold text-white">{item.itemName}</h3>
                    <p className="text-sm text-gray-400">{item.categoryName}</p>
                    <p className="text-md font-semibold text-white bg-linear-to-r from-yellow-400 
                     to-yellow-500 px-3 py-1 rounded-full shadow-md inline-block mt-1 tracking-wide">
                        ₹{item.price}
                    </p>
                </div>
            </div>

            <div className="flex flex-col items-center gap-1">
                <div className="absolute top-1 right-1 bg-gray-900 bg-opacity-80 rounded-full p-1">
                    <ShoppingCart size={16} className="" />
                </div>
                <button
                    onClick={handleAddToCart}
                    className="bg-green-800 hover:bg-green-700 text-white cursor-pointer rounded-lg w-10 h-10 flex items-center justify-center transition-all duration-150 shadow-md"
                    title="Add to Cart"
                >
                    <Plus size={22} />
                </button>
            </div>
        </div>
    );
}
