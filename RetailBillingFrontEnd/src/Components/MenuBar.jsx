import React, { useState, useRef, useEffect } from "react";
import { NavLink, useLoaderData, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, UserRound } from "lucide-react";
import { asserts } from "../assets/Assets";
import { categoryState } from "../Context/Appcontext";

export default function MenuBar() {
    const { setAuthData, Auth } = categoryState();
    const [menuOpen, setMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const userMenuRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    const LogoutLogic = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setAuthData(null, null);
        navigate('/login');
    }


    const toggleMenu = () => setMenuOpen(!menuOpen);
    const toggleUserMenu = () => setUserMenuOpen(!userMenuOpen);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setUserMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const isAdmin = Auth.role === 'ROLE_ADMIN';

    return (
        <div className="fixed top-0 left-0 w-full h-20 bg-[#1e1e1e] text-gray-300 flex items-center justify-between shadow-md z-50 px-6 md:px-12">
            <div className="flex items-center gap-3">
                <div className="md:hidden mr-3">
                    <button onClick={toggleMenu} className="text-gray-300 cursor-pointer">
                        {menuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
                <img
                    src={asserts.logo1}
                    alt="Retail Logo"
                    className="w-12 h-12 rounded-lg border border-b-blue-200 md:flex flex-center"
                />
                <div className="hidden md:flex items-center gap-8 text-base font-medium tracking-wide ml-8">
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400" : "hover:text-white"
                        }
                    >
                        DASHBOARD
                    </NavLink>
                    <NavLink
                        to="/explore"
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400" : "hover:text-white"
                        }
                    >
                        EXPLORE
                    </NavLink>
                    {
                        isAdmin && (
                            <>
                                <NavLink
                                    to="/manageitem"
                                    className={({ isActive }) =>
                                        isActive ? "text-yellow-400" : "hover:text-white"
                                    }
                                >
                                    MANAGE ITEMS
                                </NavLink>
                                <NavLink
                                    to="/managecategory"
                                    className={({ isActive }) =>
                                        isActive ? "text-yellow-400" : "hover:text-white"
                                    }
                                >
                                    MANAGE CATEGORIES
                                </NavLink>
                                <NavLink
                                    to="/manageuser"
                                    className={({ isActive }) =>
                                        isActive ? "text-yellow-400" : "hover:text-white"
                                    }
                                >
                                    MANAGE USERS
                                </NavLink>
                            </>
                        )
                    }

                    <NavLink
                        to="/history"
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400" : "hover:text-white"
                        }
                    >
                        HISTORY
                    </NavLink>
                </div>
            </div>

            <div className="relative flex items-center justify-center" ref={userMenuRef}>
                <button
                    onClick={toggleUserMenu}
                    className="flex items-center justify-center text-gray-300 hover:text-white cursor-pointer"
                >
                    <UserRound size={30} />
                </button>

                {userMenuOpen && (
                    <div className="absolute cursor-pointer top-full mt-3 left-1/2 transform -translate-x-1/2 w-20 bg-[#2a2a2a] rounded-lg shadow-lg border border-gray-700 py-2 text-sm z-50">
                        <NavLink
                            to="/profile"
                            onClick={() => setUserMenuOpen(false)}
                            className="block px-4 py-2 hover:bg-gray-700 cursor-pointer text-gray-300 text-center"
                        >
                            Profile
                        </NavLink>
                        <NavLink
                            to="/settings"
                            onClick={() => setUserMenuOpen(false)}
                            className="block px-4 py-2 hover:bg-gray-700 cursor-pointer text-gray-300 text-center"
                        >
                            Settings
                        </NavLink>
                        <button
                            onClick={() => LogoutLogic()}
                            className="block w-full text-center cursor-pointer px-4 py-2 hover:bg-gray-700 text-gray-300"
                        >
                            Logout
                        </button>
                    </div>
                )}
            </div>

            {/* MOBILE MENU */}
            {menuOpen && (
                <div className="absolute top-20 left-0 w-full bg-[#2a2a2a] flex flex-col items-start gap-4 py-8 px-6 md:hidden transition-all duration-300 cursor-pointer">
                    <NavLink
                        to="/home"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400 w-full" : "hover:text-white w-full"
                        }
                    >
                        DASHBOARD
                    </NavLink>
                    <NavLink
                        to="/explore"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400 w-full" : "hover:text-white w-full"
                        }
                    >
                        EXPLORE
                    </NavLink>
                    <NavLink
                        to="/manageuser"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400 w-full" : "hover:text-white w-full"
                        }
                    >
                        MANAGE ITEMS
                    </NavLink>
                    <NavLink
                        to="/manageitem"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400 w-full" : "hover:text-white w-full"
                        }
                    >
                        MANAGE CATEGORIES
                    </NavLink>
                    <NavLink
                        to="/managecategory"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400 w-full" : "hover:text-white w-full"
                        }
                    >
                        MANAGE USERS
                    </NavLink>
                    <NavLink
                        to="/history"
                        className={({ isActive }) =>
                            isActive ? "text-yellow-400" : "hover:text-white"
                        }
                    >
                        HISTORY
                    </NavLink>
                </div>
            )}
        </div>
    );
}
