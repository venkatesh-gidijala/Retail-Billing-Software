import React, { useEffect, useState } from 'react';
import { fetchAllOrders } from '../Apifetch.jsx/Orderfetch';

function DashBoard() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                const data = await fetchAllOrders();
                const reversed = [...data.data].reverse();
                setOrders(reversed);
            } catch (error) {
                console.error("❌ Error fetching orders:", error);
            }
        };
        loadOrders();
    }, []);

    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();


    const todayOrders = orders.filter(order => {
        const createdAt = order.createdAt || order.createAt;
        if (!createdAt) return false;

        let orderDate = new Date(createdAt);
        if (isNaN(orderDate)) return false;

        return (
            orderDate.getDate() === todayDate &&
            orderDate.getMonth() === todayMonth &&
            orderDate.getFullYear() === todayYear
        );
    });


    const totalSales = todayOrders.reduce((sum, order) => sum + parseFloat(order.subtotal || 0), 0);
    const totalOrders = todayOrders.length;
    const avgOrderValue = totalOrders ? (totalSales / totalOrders).toFixed(2) : 0;

    const recentOrders = [...todayOrders]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    return (
        <div className="h-[calc(100vh-5rem)] bg-[#2c3335] text-white p-6 cursor-pointer">
            <h1 className="text-3xl font-bold mb-6 text-center">📊 Dashboard</h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                <div className="bg-[#1e1e1e] p-6 rounded-2xl shadow-lg">
                    <h2 className="text-lg font-semibold text-gray-300 mb-2">Total Sales (Today)</h2>
                    <p className="text-3xl font-bold text-green-400">₹{totalSales.toFixed(2)}</p>
                </div>

                <div className="bg-[#1e1e1e] p-6 rounded-2xl shadow-lg">
                    <h2 className="text-lg font-semibold text-gray-300 mb-2">Total Orders (Today)</h2>
                    <p className="text-3xl font-bold text-blue-400">{totalOrders}</p>
                </div>

                <div className="bg-[#1e1e1e] p-6 rounded-2xl shadow-lg">
                    <h2 className="text-lg font-semibold text-gray-300 mb-2">Average Order Value</h2>
                    <p className="text-3xl font-bold text-yellow-400">₹{avgOrderValue}</p>
                </div>
            </div>

            <div className="bg-[#1e1e1e] p-6 rounded-2xl shadow-xl border border-gray-800">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-100">🕒 Recent Orders (Today)</h2>
                    <span className="text-sm text-gray-400">
                        {recentOrders.length} Orders
                    </span>
                </div>

                {recentOrders.length > 0 ? (
                    <div className="overflow-x-auto rounded-xl border border-gray-800">
                        <table className="min-w-full text-sm text-gray-300">
                            <thead className="bg-[#262626] text-gray-400 uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="py-3 px-4 text-left">Order ID</th>
                                    <th className="py-3 px-4 text-left">Customer</th>
                                    <th className="py-3 px-4 text-left">Phone</th>
                                    <th className="py-3 px-4 text-left">Date</th>
                                    <th className="py-3 px-4 text-left">Payment</th>
                                    <th className="py-3 px-4 text-left">Status</th>
                                    <th className="py-3 px-4 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {recentOrders.map((order, idx) => {
                                    const createdAt = order.createdAt || order.createAt;
                                    const status = order.paymentDetails?.status?.toLowerCase() || 'unknown';
                                    const statusColor =
                                        status === 'pending'
                                            ? 'text-yellow-400 bg-yellow-400/10'
                                            : status === 'failed'
                                                ? 'text-red-400 bg-red-400/10'
                                                : 'text-green-400 bg-green-400/10';

                                    return (
                                        <tr
                                            key={idx}
                                            className="hover:bg-[#2b2b2b] transition-colors duration-200"
                                        >
                                            <td className="py-3 px-4 font-medium text-gray-200">
                                                #{order.orderId}
                                            </td>
                                            <td className="py-3 px-4">{order.customerName}</td>
                                            <td className="py-3 px-4">{order.phonenumber}</td>
                                            <td className="py-3 px-4 text-gray-400">
                                                {createdAt ? new Date(createdAt).toLocaleString() : '—'}
                                            </td>
                                            <td className="py-3 px-4">{order.paymentMethod || '—'}</td>
                                            <td className="py-3 px-4">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}
                                                >
                                                    {order.paymentDetails?.status || 'Unknown'}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-right font-semibold text-green-400">
                                                ₹{Number(order.grandtotal || 0).toLocaleString('en-IN', {
                                                    minimumFractionDigits: 2,
                                                })}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-10 text-center text-gray-500 border border-gray-700 rounded-xl">
                        No orders found for today.
                    </div>
                )}
            </div>

        </div>
    );
}

export default DashBoard;
