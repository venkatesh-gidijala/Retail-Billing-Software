import axios from "axios";

export const AddItem = async (Item) => {
    return await axios.post('http://localhost:8080/api/v1.0/admin/add', Item
        , {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        });
}

export const DeleteItem = async (ItemId) => {
    return await axios.delete(`http://localhost:8080/api/v1.0/admin/delete/${ItemId}`,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        });
}
export const FetchAllItems = async () => {
    return await axios.get('http://localhost:8080/api/v1.0/items',
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        });
}