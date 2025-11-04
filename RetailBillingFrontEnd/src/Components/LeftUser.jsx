import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { AddUser } from "../Apifetch.jsx/UsersApi";

function LeftUser({ load, setload }) {

    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setloading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setloading(true);
        if (password !== confirmPassword) {
            toast.error("Passwords do not match!");
            return;
        }
        try {
            const respose = await AddUser({ name, email, password, role: "ROLE_USER" });
            if (respose.status === 201 || respose.status === 202) {
                toast.success("User created successfully");
                console.log("User created:", respose.data);
                setload(!load);
            } else {
                toast.error("User creation failed");
            }
        } catch (Error) {
            console.error("Error creating user:", Error);
            toast.error("Error creating user");
        } finally {
            setloading(false);
        }
    };

    return (
        <div className="w-full h-full flex justify-center items-center">
            <form
                onSubmit={handleSubmit}
                className="w-full h-full bg-[#1e1e1e] rounded-xl p-10 flex flex-col gap-5 shadow-md"
            >
                <h2 className="text-2xl font-semibold text-center text-yellow-400">
                    Create Sales Associate User
                </h2>
                <div className="flex flex-col">
                    <label className="mb-1 text-gray-300">User Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setname(e.target.value)}
                        className="w-full p-3 rounded-lg bg-[#333] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="Enter User name"
                        required
                    />
                </div>

                <div className="flex flex-col">
                    <label className="mb-1 text-gray-300">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setemail(e.target.value)}
                        className="w-full p-3 rounded-lg bg-[#333] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="example@email.com"
                        required
                    />
                </div>

                <div className="flex flex-col relative">
                    <label className="mb-1 text-gray-300">Password</label>
                    <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                        className="w-full p-3 pr-10 rounded-lg bg-[#333] text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="••••••••"
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-10 text-gray-400 hover:text-yellow-400 cursor-pointer"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>

                <div className="flex flex-col relative">
                    <label className="mb-1 text-gray-300">Confirm Password</label>
                    <input
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={`w-full p-3 pr-10 rounded-lg bg-[#333] text-white focus:outline-none focus:ring-2 ${confirmPassword && password !== confirmPassword
                            ? "focus:ring-red-500 border border-red-500"
                            : "focus:ring-yellow-400"
                            }`}
                        placeholder="Re-enter password"
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-3 top-10 text-gray-400 hover:text-yellow-400 cursor-pointer"
                    >
                        {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>

                <div className="flex flex-col">
                    <label className="mb-1 text-gray-300">Role</label>
                    <input
                        type="text"
                        value="User"
                        disabled
                        className="w-full p-3 rounded-lg bg-[#333] text-gray-400 focus:outline-none border border-gray-600 cursor-not-allowed"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`mt-auto w-full font-semibold py-3 rounded-lg transition ${loading
                        ? "bg-yellow-600 cursor-not-allowed"
                        : "bg-yellow-400 hover:bg-yellow-500 cursor-pointer"
                        }`}
                >
                    {loading ? "...loading" : "Add User"}
                </button>
            </form>
        </div>
    );
}

export default LeftUser;
