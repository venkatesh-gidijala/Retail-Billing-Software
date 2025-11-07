import axios from "axios";

export const createRazorpayOrder = async (orderData) => {
    return await axios.post('http://localhost:8080/api/v1.0/payment',
        orderData,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
            },
        }
    );
}

export const verifyPayment = async (paymentData) => {
    return await axios.post('http://localhost:8080/api/v1.0/payment/verify',
        paymentData,
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
            },
        }
    );
}   