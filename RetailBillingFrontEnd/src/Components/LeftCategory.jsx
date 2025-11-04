import React, { useState } from "react";
import toast from "react-hot-toast";
import { CategoryAdd } from "../Apifetch.jsx/Categoryfetch";
import { categoryState } from "../Context/Appcontext";

function LeftCategory() {
    const { Fetch, setfetch } = categoryState();
    const [categoryName, setCategoryName] = useState("");
    const [description, setDescription] = useState("");
    const [bgColor, setBgColor] = useState("#ffffff");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setloading] = useState(false);


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const cloudnaryuploadfunction = async () => {
        const data = new FormData();
        data.append("file", image);
        data.append("upload_preset", "Retailbilling");
        data.append("cloud_name", "ds9cdbved");
        const response = await fetch("https://api.cloudinary.com/v1_1/ds9cdbved/image/upload",
            {
                method: "POST",
                body: data
            }
        );
        return await response.json();
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image) {
            toast.error("Please upload an image");
            return;
        }
        setloading(true);
        const baseurl = await cloudnaryuploadfunction();
        const imageUrl = baseurl.url;
        const newCategory = {
            imageUrl: imageUrl,
            name: categoryName,
            description: description,
            bgColor: bgColor,
        };
        try {
            const response = await CategoryAdd(newCategory);
            if (response.status === 201) {
                toast.success("Category added successfully");
                console.log("Category added:", response.data);
                setfetch(!Fetch);
            } else {
                toast.error("Failed to add category");
            }
        } catch (err) {
            console.error(err);
            toast.error("An error occurred while adding the category");
        } finally {
            setloading(false);
            setCategoryName("");
            setDescription("");
            setBgColor("#ffffff");
            setImage(null);
            setPreview(null);
        }
    };

    return (
        <div className="w-full h-full flex justify-center items-center">
            <form
                onSubmit={handleSubmit}
                className="w-full h-full bg-[#1e1e1e] rounded-xl p-8 flex flex-col gap-6 shadow-md"
            >
                <h2 className="text-2xl font-semibold text-center text-yellow-400">
                    Add New Category
                </h2>

                <div className="flex flex-col items-center">
                    <label
                        htmlFor="image"
                        className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-500 rounded-xl p-4 hover:border-yellow-400 transition w-32 h-32"
                    >
                        {preview ? (
                            <img
                                src={preview}
                                alt="Preview"
                                className="w-full h-full rounded-lg object-cover"
                            />
                        ) : (
                            <span className="text-gray-400 text-sm">Upload Image</span>
                        )}
                    </label>
                    <input
                        id="image"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                    />
                </div>
                <div className="flex flex-col">
                    <label className="mb-1 text-gray-300">Category Name</label>
                    <input
                        type="text"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        className="w-full p-3 rounded-lg bg-[#333] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="Enter category name"
                        required
                    />
                </div>
                <div className="flex flex-col">
                    <label className="mb-1 text-gray-300">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full p-3 rounded-lg bg-[#333] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        rows="4"
                        placeholder="Enter description"
                        required
                    ></textarea>
                </div>
                <div className="flex flex-col">
                    <label className="text-gray-300">Background Color</label>
                    <input
                        type="color"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="w-30 h-10 border-0 rounded-full cursor-pointer"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`mt-auto w-full font-semibold py-3 rounded-lg transition 
                        ${loading
                            ? "bg-yellow-600 cursor-not-allowed"
                            : "bg-yellow-400 hover:bg-yellow-500 cursor-pointer"}`
                    }>
                    {loading ? "...loading" : "Add Category"}
                </button>
            </form>
        </div>
    );
}

export default LeftCategory;
