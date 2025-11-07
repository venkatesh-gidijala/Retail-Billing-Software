import React from "react";
import "./../index.css";
import SelectionCategoryCard from "./SelectionCategoryCard";
import { asserts } from "../assets/Assets";

export default function DisplayCategory({ categories, seletcedCategory, setSelectedCategory }) {
    return (
        <div className="flex flex-col h-full border border-gray-700 bg-[#2c3335] rounded-xl p-4 shadow-lg">
            {/* <h2 className="text-white text-lg font-semibold mb-3 border-b border-white pb-2">
                Display Category
            </h2> */}

            <div
                className="flex-1 flex flex-wrap gap-3.5 items-start justify-start overflow-y-scroll scrollbar-thin 
                           scrollbar-thumb-gray-600 scrollbar-track-transparent scrollbar-hide"
            >
                <div
                    key="all"
                >
                    <SelectionCategoryCard
                        category={{
                            name: "All Items",
                            imageUrl: asserts.logo3,
                            items: categories.length,
                        }}
                        onClick={() => setSelectedCategory("")}
                        isSelected={seletcedCategory === ""}
                    />
                </div>


                {categories && categories.length > 0 ? (
                    categories.map((category, index) => (
                        <SelectionCategoryCard
                            key={index}
                            category={category}
                            onClick={() => setSelectedCategory(category.categoryId)}
                            isSelected={seletcedCategory === category.categoryId}
                        />
                    ))
                ) : (
                    <p className="text-gray-400">No categories available.</p>
                )}
            </div>
        </div>
    );
}
