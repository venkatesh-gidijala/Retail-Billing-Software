import React, { useState } from "react";
import UserCard from "./UserCard";
import toast from "react-hot-toast";
import { DeleteUser } from "../Apifetch.jsx/UsersApi";
import { Search } from "lucide-react";

function RightUser({ users, load, setload }) {
    const [search, setSearch] = useState("");

    const onDelete = async (userId) => {
        try {
            const response = await DeleteUser(userId);
            if (response.status === 204) {
                toast.success("User deleted successfully");
                setload(!load);
            } else {
                toast.error("Failed to delete user");
            }
        } catch (error) {
            toast.error("Error deleting user");
            console.log(error);
        }
    };
    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase()) ||
            user.role.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-4 p-3 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 h-full">
            <div className="relative mb-2">
                <Search className="absolute left-3 top-3 border-gray-500" size={18} />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, email, or role..."
                    className="w-full pl-10 p-2 rounded-lg bg-[#1e272e] text-white  border border-amber-200focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
            </div>
            {filteredUsers && filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                    <UserCard
                        key={user.userId}
                        user={user}
                        onDelete={onDelete}
                    />
                ))
            ) : (
                <p className="text-gray-400 text-center mt-4">No users found.</p>
            )}
        </div>
    );
}

export default RightUser;
