import React, { useEffect, useState } from 'react';
import { fetchAllOrders } from '../Apifetch.jsx/Orderfetch';
import '../App.css';

const History = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const data = await fetchAllOrders();
                setOrders([...data.data].reverse());
            } catch (error) {
                console.error("Error fetching orders:", error);
            } finally {
                setLoading(false);
            }
        };
        loadOrders();
    }, []);

    const toggleTheme = () => setDarkMode(!darkMode);

    if (loading) {
        return <div style={{ padding: '20px', textAlign: 'center', color: darkMode ? '#fff' : '#000' }}>Loading orders...</div>;
    }

    if (orders.length === 0) {
        return <div style={{ padding: '20px', textAlign: 'center', color: darkMode ? '#fff' : '#000' }}>No orders found.</div>;
    }

    const themeStyles = {
        background: darkMode ? '#121212' : '#f9f9f9',
        color: darkMode ? '#fff' : '#000',
        tableHeaderBg: darkMode ? '#1e1e1e' : '#f4f4f4',
        tableRowBg: darkMode ? '#1a1a1a' : '#fff',
        pendingColor: '#ff6b6b',
        failedColor: '#f39c12',
        successColor: '#4caf50'
    };

    return (
        <div style={{ height: 'calc(100vh - 5rem)', cursor: 'Pointer', background: themeStyles.background, color: themeStyles.color, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", padding: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: '600' }}>Order History Dashboard</h1>
                <button
                    onClick={toggleTheme}
                    style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer',
                        background: darkMode ? '#fff' : '#121212',
                        color: darkMode ? '#121212' : '#fff',
                        fontWeight: '600',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
                    }}>
                    {darkMode ? 'Light Mode' : 'Dark Mode'}
                </button>
            </div>

            <div className="table-container">
                <table style={{ width: '100%', borderCollapse: 'collapse', cursor: 'Pointer' }}>
                    <thead style={{ backgroundColor: themeStyles.tableHeaderBg, textAlign: 'left', position: 'sticky', top: 0, zIndex: 1 }}>
                        <tr>
                            <th style={{ padding: '12px', borderBottom: '1px solid #333' }}>Order ID</th>
                            <th style={{ padding: '12px', borderBottom: '1px solid #333' }}>Customer</th>
                            <th style={{ padding: '12px', borderBottom: '1px solid #333' }}>Phone</th>
                            <th style={{ padding: '12px', borderBottom: '1px solid #333' }}>Date</th>
                            <th style={{ padding: '12px', borderBottom: '1px solid #333' }}>Payment Method</th>
                            <th style={{ padding: '12px', borderBottom: '1px solid #333' }}>Status</th>
                            <th style={{ padding: '12px', borderBottom: '1px solid #333', textAlign: 'right' }}>Grand Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order, idx) => {
                            const status = order.paymentDetails.status?.toLowerCase();
                            let statusColor = themeStyles.successColor;
                            if (status === 'pending') statusColor = themeStyles.pendingColor;
                            else if (status === 'failed') statusColor = themeStyles.failedColor;

                            return (
                                <tr key={idx} style={{ borderBottom: '1px solid #333', backgroundColor: themeStyles.tableRowBg }}>
                                    <td style={{ padding: '10px' }}>{order.orderId}</td>
                                    <td style={{ padding: '10px' }}>{order.customerName}</td>
                                    <td style={{ padding: '10px' }}>{order.phonenumber}</td>
                                    <td style={{ padding: '10px' }}>{new Date(order.createAt).toLocaleString()}</td>
                                    <td style={{ padding: '10px' }}>{order.paymentMethod}</td>
                                    <td style={{ padding: '10px', color: statusColor }}>
                                        {order.paymentDetails.status}
                                    </td>
                                    <td style={{ padding: '10px', textAlign: 'right' }}>
                                        ₹{Number(order.grandtotal || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default History;
