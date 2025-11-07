import axios from "axios";
export const CategoryAdd = async (category) => {
    return await axios.post('http://localhost:8080/api/v1.0/admin/Category', category
        , {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        });
}

export const DeleteCategory = async (categoryId) => {
    return await axios.delete(`http://localhost:8080/api/v1.0/admin/Category/${categoryId}`
        , {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        });
}

export const FetchAllCategores = async () => {
    return await axios.get('http://localhost:8080/api/v1.0/Category', {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        }
    });
}

