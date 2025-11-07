import React, { useState } from "react";
import "./../index.css";
import DisplayCategory from "../Components/DisplayCategory";
import DisplayItems from "./DisplayItems";
import CustomerForm from "../Components/CustomerForm";
import CartItems from "../Components/CartItems";
import Payment from "../Components/Payment";
import { categoryState } from "../Context/Appcontext";

export default function Explore() {
    const { categories } = categoryState();
    const [seletcedCategory, setSelectedCategory] = useState("");
    const [CustomerName, setCustomerName] = useState("");
    const [phonenumber, setPhoneNumber] = useState("");

    return (
        <div className="flex gap-4 w-full bg-[#2c3335] p-4 cursor-pointer h-[calc(100vh-5rem)] overflow-hidden">
            <div className="flex flex-col flex-2  h-full">
                <div className="border border-[#ccc] bg-[#2c3335] rounded-t-xl p-1 min-h-[260px] max-h-[260px] shadow-lg overflow-y-auto scrollbar-hide">
                    <DisplayCategory
                        seletcedCategory={seletcedCategory}
                        setSelectedCategory={setSelectedCategory}
                        categories={categories}
                    />
                </div>

                <div className="border border-[#ccc] bg-[#2c3335] rounded-b-xl p-2 flex-1 shadow-lg overflow-y-auto scrollbar-hide">
                    <DisplayItems seletcedCategory={seletcedCategory}
                        setSelectedCategory={setSelectedCategory} />
                </div>
            </div>

            <div className="flex flex-col flex-1  h-full">
                <div className="border border-[#ccc] bg-[#2c3335] rounded-t-xl p-3 min-h-[100px] shadow-lg">
                    <CustomerForm
                        CustomerName={CustomerName}
                        phonenumber={phonenumber}
                        setCustomerName={setCustomerName}
                        setPhoneNumber={setPhoneNumber}
                    />
                </div>
                <div className="border border-[#ccc] bg-[#2c3335]  p-4 flex-1 shadow-lg overflow-y-auto scrollbar-hide">
                    <CartItems />
                </div>
                <div className="border border-[#ccc] bg-[#2c3335] rounded-b-xl p-5 min-h-[200px] shadow-lg">
                    <Payment CustomerName={CustomerName}
                        phonenumber={phonenumber}
                        setCustomerName={setCustomerName}
                        setPhoneNumber={setPhoneNumber} />
                </div>
            </div>
        </div>
    );
}
