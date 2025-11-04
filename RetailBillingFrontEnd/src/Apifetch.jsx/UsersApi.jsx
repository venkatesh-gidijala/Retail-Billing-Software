import axios from "axios";

export const AddUser = async (user) => {
    return await axios.post('http://localhost:8080/api/v1.0/admin/register', user
        , {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        });
}

export const DeleteUser = async (userId) => {
    return await axios.delete(`http://localhost:8080/api/v1.0/admin/users/${userId}`
        , {
            headers: {
                'content-type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        });
}

export const FetchAllUsers = async () => {
    return await axios.get('http://localhost:8080/api/v1.0/admin/users', {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        }
    });
}
