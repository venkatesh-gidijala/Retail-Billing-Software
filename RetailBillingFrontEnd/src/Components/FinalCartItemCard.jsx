import React from "react";
import { Trash2, Plus, Minus } from "lucide-react";
import { categoryState } from "../Context/Appcontext";

export default function CartItemCard({ item }) {
    const { removeFromCart, updateCartQuantity } = categoryState();

    const handleIncrease = () => updateCartQuantity(item.itemId, item.Quantity + 1);
    const handleDecrease = () => {
        if (item.Quantity > 1) updateCartQuantity(item.itemId, item.Quantity - 1);
        else removeFromCart(item.itemId);
    };
    const handleDelete = () => removeFromCart(item.itemId);

    return (
        <div
            className="flex items-center justify-between gap-6 bg-[#1e2227] p-3 rounded-2xl 
                       shadow-md  hover:border-yellow-400 hover:shadow-lg 
                       transition-all duration-300"
        >
            <div className="flex flex-col gap-1 flex-1">
                <h3 className="text-md font-semibold text-white truncate max-w-[300px]">
                    {item.itemName}
                </h3>
                <p className="text-md font-semibold text-yellow-400">
                    <span className="text-ora">Total: </span>₹ {(item.price * item.Quantity).toFixed(2)}
                </p>
            </div>

            <div className="flex flex-col items-center gap-2 ">
                <div className="flex items-center bg-gray-800 px-2 py-1 rounded-lg border border-white ">
                    <button
                        onClick={handleDecrease}
                        className="p-1 hover:bg-gray-700 bg-white rounded-md transition cursor-pointer"
                    >
                        <Minus size={14} />
                    </button>
                    <span className="text-white text-sm w-6 text-center font-semibold">
                        {item.Quantity}
                    </span>
                    <button
                        onClick={handleIncrease}
                        className="p-1 hover:bg-gray-700 bg-white rounded-md transition cursor-pointer"
                    >
                        <Plus size={14} />
                    </button>
                </div>
                <p className="text-xs text-white">Qty</p>
            </div>


            <div className="flex flex-col items-center gap-1">
                <button
                    onClick={handleDelete}
                    className="p-2 bg-red-600 rounded-lg hover:bg-red-500 text-white transition cursor-pointer"
                    title="Remove from cart"
                >
                    <Trash2 size={16} />
                </button>
                <span className="text-xs text-gray-400">Remove</span>
            </div>
        </div>
    );
}
