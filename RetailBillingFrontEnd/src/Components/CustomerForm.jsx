import React from "react";

export default function CustomerForm({
    CustomerName,
    phonenumber,
    setCustomerName,
    setPhoneNumber,
}) {


    return (
        <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-300">Customer Name</label>
                <input
                    type="text"
                    value={CustomerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter customer name"
                    className="p-2 rounded-lg bg-[#3b4143] text-white placeholder-gray-400 
                               focus:outline-none focus:ring-2 focus:ring-gray-400 border border-gray-600"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-300">Phone Number</label>
                <input
                    type="tel"
                    value={phonenumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Enter phone number"
                    className="p-2 rounded-lg bg-[#3b4143] text-white placeholder-gray-400 
                               focus:outline-none focus:ring-2 focus:ring-gray-400 border border-gray-600"
                />
            </div>
        </div>
    );
}
