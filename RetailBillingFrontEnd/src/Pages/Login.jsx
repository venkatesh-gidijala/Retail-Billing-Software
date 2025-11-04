import React, { useState } from "react";
import { asserts } from "../assets/Assets";
import { LoginApis } from "../Apifetch.jsx/LoginApis";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { categoryState } from "../Context/Appcontext";
import { Eye, EyeOff } from "lucide-react"; // 👈 import icons (make sure lucide-react is installed)

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { setAuthData, Fetch, setfetch } = categoryState();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await LoginApis({ email, password });
            if (response.status === 200) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('role', response.data.role);
                setAuthData(response.data.token, response.data.role);
                setfetch(!Fetch);
                navigate('/dashboard');
                toast.success("Login successful!");
            } else {
                toast.error("Login failed. Please check your credentials.");
            }
        } catch (error) {
            toast.error("Login failed. Please check your credentials.");
            console.error("Login failed:", error);
        } finally {
            setEmail("");
            setPassword("");
            setLoading(false);
        }
    };

    return (
        <div
            className="fixed top-0 left-0 w-screen h-screen flex items-center justify-center bg-cover bg-center overflow-hidden z-50"
            style={{ backgroundImage: `url(${asserts.logo2})` }}
        >
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl shadow-2xl p-10 w-[90%] max-w-md text-white">
                <h2 className="text-4xl font-semibold text-center mb-8 drop-shadow-lg">
                    Login
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-white/90">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            required
                        />
                    </div>

                    <div className="relative">
                        <label className="block text-sm font-medium mb-1 text-white/90">
                            Password
                        </label>
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 pr-10 rounded-md bg-white/10 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            required
                        />
                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-[38px] cursor-pointer text-white/80 hover:text-yellow-300 transition"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </span>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`mt-auto w-full font-semibold py-3 rounded-lg transition 
                        ${loading
                                ? "bg-yellow-600 cursor-not-allowed"
                                : "bg-yellow-400 hover:bg-yellow-500 cursor-pointer"}`}
                    >
                        {loading ? "...loading" : "Login"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
