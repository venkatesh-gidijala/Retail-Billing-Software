import React from "react";
import { categoryState } from "../Context/Appcontext";
import FinalCartItemCard from "./FinalCartItemCard";

function CartItems() {
    const { CartItems } = categoryState();

    return (
        <div className="flex flex-col gap-3">

            {CartItems && CartItems.length > 0 ? (
                CartItems.map((item) => (
                    <FinalCartItemCard key={item.itemId} item={item} />
                ))
            ) : (
                <p className="text-gray-400 text-sm">No items in cart</p>
            )}
        </div>
    );
}

export default CartItems;
