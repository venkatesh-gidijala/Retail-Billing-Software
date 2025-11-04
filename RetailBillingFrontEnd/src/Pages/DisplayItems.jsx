import React, { useState } from "react";
import { categoryState } from "../Context/Appcontext";
import ItemCartCard from "../Components/ItemCartCard";
import { Search } from "lucide-react";
import "./../index.css";

function DisplayItems({ seletcedCategory }) {
    const { items } = categoryState();
    const [searchTerm, setSearchTerm] = useState("");

    const filteredItems = items
        .filter((item) => {
            if (!seletcedCategory) return true;
            return item.categoryId === seletcedCategory;
        })
        .filter((item) =>
            item.itemName?.toLowerCase().includes(searchTerm.toLowerCase())
        );

    return (
        <div className="bg-[#2c3335] text-white p-3 rounded-xl flex flex-col h-full">
            <div className="sticky top-0 z-10 bg-[#2c3335] pb-2 mb-2 flex items-center justify-end">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search items..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="p-2 pr-9 w-56 rounded-lg bg-gray-800 text-white placeholder-gray-400 
                                   focus:outline-none focus:ring-2 border border-gray-600"
                    />
                    <Search
                        size={18}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    />
                </div>
            </div>

            <div className="overflow-y-auto flex-1 pr-2 scrollbar-hide">
                {filteredItems && filteredItems.length > 0 ? (
                    <div className="flex flex-col gap-4">
                        {filteredItems.map((item) => (
                            <ItemCartCard key={item.itemid} item={item} />
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-400">No items found.</p>
                )}
            </div>
        </div>
    );
}

export default DisplayItems;
