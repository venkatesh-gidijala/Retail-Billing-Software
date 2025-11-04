import React from "react";
import { Trash2 } from "lucide-react";

function UserCard({ user, onDelete }) {
    return (
        <div className="w-full bg-[#1e1e1e] hover:bg-[#2a2a2a] transition cursor-pointer rounded-xl shadow-lg p-4 grid grid-cols-3 items-center border border-gray-700 hover:border-yellow-400">
            <div className="flex flex-col text-white">
                <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-yellow-400 truncate">
                        {user.name}
                    </h3>
                    <span
                        className={`px-2 py-1 rounded text-xs font-medium ${user.role === "ROLE_ADMIN"
                            ? "bg-red-600"
                            : "bg-green-600"
                            }`}
                    >
                        {user.role.replace("ROLE_", "")}
                    </span>
                </div>

                <p className="text-gray-400 text-sm truncate mt-1">
                    {user.email}
                </p>
            </div>

            <div className="text-center text-white">
                <p className="text-gray-500 text-xs">Joined on</p>
                <p className="text-gray-300 text-sm font-medium">
                    {new Date(user.createdAtTimestamp).toLocaleDateString()}
                </p>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={() => onDelete(user.userId)}
                    className="p-3 bg-red-600 hover:bg-red-700 rounded-lg transition cursor-pointer"
                    title="Delete User"
                >
                    <Trash2 className="w-5 h-5 text-white" />
                </button>
            </div>
        </div>
    );
}

export default UserCard;
