import { createContext, useContext, useEffect, useState } from "react";
import { FetchAllCategores } from "../Apifetch.jsx/Categoryfetch";
import { FetchAllItems } from "../Apifetch.jsx/ItemApis";

export const Appcontext = createContext(null);

export const AppcontextProvider = ({ children }) => {
    const [Fetch, setfetch] = useState(false);
    const [categories, setCategories] = useState([]);
    const [items, setItems] = useState([]);
    const [Auth, setAuth] = useState({ token: null, role: null });

    console.log(categories)
    useEffect(() => {
        const LoadData = async () => {
            const response = await FetchAllCategores();
            const ItemResponse = await FetchAllItems();
            setCategories(response.data);
            setItems(ItemResponse.data);
        };
        LoadData();
    }, [Fetch]);

    const setAuthData = (token, role) => {
        setAuth({ token, role });
    }
    console.log(items)

    const contextValues = {
        categories,
        setCategories,
        items,
        setItems,
        Fetch,
        setfetch,
        setAuthData,
        Auth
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
