import React, { useState } from "react";
import { categoryState } from "../Context/Appcontext";
import CategoryCards from "./CategoryCards";
import { DeleteCategory } from "../Apifetch.jsx/Categoryfetch";
import toast from "react-hot-toast";

function RightCategory() {
    const { categories, Fetch, setfetch } = categoryState();
    const [search, setSearch] = useState("");

    const handleDelete = async (id) => {
        try {
            const response = await DeleteCategory(id);
            if (response.status === 204) {
                toast.success("Category deleted successfully");
                setfetch(!Fetch);
            } else {
                toast.error("Failed to delete category");
            }
        } catch (error) {
            console.error("Error deleting category:", error);
            toast.error("Error deleting category");
        }
    };
    const filteredCategories = categories.filter((cat) =>
        cat.name.toLowerCase().includes(search.toLowerCase())
    );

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
                {filteredCategories.length > 0 ? (
                    filteredCategories.map((cat) => (
                        <CategoryCards
                            key={cat.categoryId}
                            category={cat}
                            onDelete={handleDelete}
                        />
                    ))
                ) : (
                    <p className="text-gray-400 text-center mt-4">
                        No categories found.
                    </p>
                )}
            </div>
        </div>
    );
}

export default RightCategory;
