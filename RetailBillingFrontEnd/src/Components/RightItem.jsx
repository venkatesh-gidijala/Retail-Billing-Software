import React, { useState } from 'react'
import { categoryState } from '../Context/Appcontext';
import toast from 'react-hot-toast';
import { DeleteItem } from '../Apifetch.jsx/ItemApis';
import ItemCard from './ItemCard';

export default function RightItem() {
    const [search, setSearch] = useState("");
    const { items, Fetch, setfetch } = categoryState();

    const filterItem = items.filter((item) =>
        item.itemName.toLowerCase().includes(search.toLowerCase())
    );
    const handleDelete = async (itemId) => {
        try {
            const response = await DeleteItem(itemId);
            if (response.status === 204) {
                toast.success("Item deleted successfully");
                setfetch(!Fetch);
            } else {
                toast.error("Failed to delete item");
            }
        } catch (error) {
            console.error("Error deleting item:", error);
            toast.error("Error deleting item");

        }
    }

    return (
        <div className="flex flex-col h-full ">
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search categories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-2 rounded-md bg-[#1e272e] text-white outline-none border border-gray-500 focus:border-yellow-400"
                />
            </div>
            <div
                className="flex flex-col gap-5 p-2 overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent scrollbar-hide"
                style={{
                    height: "calc(100vh - 200px)",
                    minHeight: "400px",
                }}
            >
                {filterItem.length > 0 ? (
                    filterItem.map((cat, index) => (
                        <ItemCard
                            key={index}
                            item={cat}
                            onDelete={handleDelete}
                        />
                    ))
                ) : (
                    <p className="text-gray-400 text-center mt-4">
                        No Item found.
                    </p>
                )}
            </div>
        </div>
    )
}
