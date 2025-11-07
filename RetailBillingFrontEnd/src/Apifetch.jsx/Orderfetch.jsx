import axios from "axios";

export const createOrder = async (orderData) => {
    return await axios.post('http://localhost:8080/api/v1.0/order',
        orderData,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
            },
        }
    );
}

export const fetchAllOrders = async () => {
    return await axios.get('http://localhost:8080/api/v1.0/order',
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
            },
        }
    );
}

export const deleteOrder = async (orderId) => {
    return await axios.delete(`http://localhost:8080/api/v1.0/order/${orderId}`,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
            },
        }
    );
}