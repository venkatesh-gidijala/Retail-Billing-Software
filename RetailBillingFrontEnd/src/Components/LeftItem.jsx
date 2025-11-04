import React, { useState } from 'react'
import { categoryState } from '../Context/Appcontext';
import toast from 'react-hot-toast';
import { AddItem } from '../Apifetch.jsx/ItemApis';

function LeftItem() {
    const { Fetch, setfetch, categories } = categoryState();
    const [category, setCategory] = useState("");
    const [ItemName, setItemName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setprice] = useState();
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
        data.append('file', image);
        data.append('upload_preset', 'Retailbilling');
        data.append('cloude_name', 'ds9cdbved');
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
        setloading(true);
        try {
            const baseUrl = await cloudnaryuploadfunction();
            const imageUrl = baseUrl.url;
            const newItem = {
                imgUrl: imageUrl,
                itemName: ItemName,
                categoryId: category,
                description: description,
                price: price
            }
            const response = await AddItem(newItem);
            if (response.status === 201 || response.status === 202) {
                toast.success("Item added successfully");
                console.log("Item added:", response.data);
                setfetch(!Fetch);
            } else {
                toast.error("Item addition failed");
            }
        } catch (error) {
            toast.error("Item addition failed");
            console.error("Item addition failed:", error);
        } finally {
            setloading(false);
            setCategory("");
            setItemName("");
            setDescription("");
            setprice("");
            setImage(null);
            setPreview(null);
        }
    }
    return (
        <div className="w-full h-full flex justify-center items-center">
            <form
                onSubmit={handleSubmit}
                className="w-full h-full bg-[#1e1e1e] rounded-xl p-4 flex flex-col gap-4 shadow-md"
            >
                <h2 className="text-2xl font-semibold text-center text-yellow-400">
                    Add New Item
                </h2>

                <div className="flex flex-col items-center">
                    <label
                        htmlFor="image"
                        className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-500 rounded-xl p-4 hover:border-yellow-400 transition w-22 h-24"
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
                    <label className="mb-1 text-gray-300">Item Name</label>
                    <input
                        type="text"
                        value={ItemName}
                        onChange={(e) => setItemName(e.target.value)}
                        className="w-full p-3 rounded-lg bg-[#333] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="Enter Item name"
                        required
                    />
                </div>
                <div className="flex flex-col">
                    <label className="mb-1 text-gray-300">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full p-3 rounded-lg bg-[#333] cursor-pointer text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        required
                    >
                        <option value="">-- Select Category --</option>

                        {categories.map((cat) => (
                            <option key={cat.categoryId} value={cat.categoryId}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col">
                    <label className="mb-1 text-gray-300">Price</label>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setprice(e.target.value)}
                        className="w-full p-3 rounded-lg bg-[#333] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="200.00"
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
    )
}

export default LeftItem