import { createContext, useContext, useEffect, useState } from "react";
import { FetchAllCategores } from "../Apifetch.jsx/Categoryfetch";
import { FetchAllItems } from "../Apifetch.jsx/ItemApis";
import { useNavigate } from "react-router-dom";

export const Appcontext = createContext(null);

export const AppcontextProvider = ({ children }) => {
    const [Fetch, setfetch] = useState(false);
    const [categories, setCategories] = useState([]);
    const [items, setItems] = useState([]);
    const [Auth, setAuth] = useState({ token: null, role: null });
    const [CartItems, setCartItems] = useState([]);

    const AddToCart = (item) => {
        const existedItme = CartItems.find((CartItem) => CartItem.itemId === item.itemId)
        if (existedItme) {
            setCartItems(CartItems.map((CartItem) =>
                CartItem.itemId === item.itemId ? { ...existedItme, quantity: existedItme.quantity + 1 } : CartItem
            ))
        } else {
            setCartItems([...CartItems, { ...item, quantity: 1 }])
        }
    };
    const removeFromCart = (itemId) => {
        setCartItems((prev) => prev.filter((item) => item.itemId !== itemId));
    };

    const updateCartQuantity = (itemId, newQuantity) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.itemId === itemId ? { ...item, Quantity: newQuantity } : item
            )
        );
    };
    useEffect(() => {
        const LoadData = async () => {
            const response = await FetchAllCategores();
            const ItemResponse = await FetchAllItems();
            setCategories(response.data);
            setItems(ItemResponse.data);
        };
        LoadData();
    }, [Fetch]);

    const clearCart = () => {
        setCartItems([]);
    }

    const setAuthData = (token, role) => {
        setAuth({ token, role });
    }

    const contextValues = {
        categories,
        setCategories,
        items,
        setItems,
        Fetch,
        setfetch,
        setAuthData,
        Auth,
        setCartItems,
        CartItems,
        AddToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart
    };

    return (
        <Appcontext.Provider value={contextValues}>
            {children}
        </Appcontext.Provider>
    );
};


export const categoryState = () => {
    return useContext(Appcontext);
};

export default AppcontextProvider;
