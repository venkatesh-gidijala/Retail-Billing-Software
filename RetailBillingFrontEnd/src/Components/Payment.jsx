import React, { useState } from "react";
import { categoryState } from "../Context/Appcontext";
import { createOrder, deleteOrder } from "../Apifetch.jsx/Orderfetch";
import toast from "react-hot-toast";
import { createRazorpayOrder, verifyPayment } from "../Apifetch.jsx/Paymentfetch";
import { AppConstants } from "../util/AppConstants";
import Recipt from "./Recipt";

function Payment({ CustomerName, phonenumber, setCustomerName, setPhoneNumber }) {
    const { CartItems, clearCart } = categoryState();
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);
    const [showpopup, setshowpopup] = useState(false);

    const totalAmount = CartItems.reduce(
        (total, item) => total + item.price * item.Quantity,
        0
    );

    const clearAll = () => {
        setCustomerName("");
        setPhoneNumber("")
        clearCart();
    }

    const placeOrder = () => {
        setshowpopup(true);
        clearAll();
    }

    const onclose = () => {
        setshowpopup(false);
        setOrderDetails(null);
    }
    const handleprintrecipt = () => {
        window.print();
    }

    const tax = totalAmount * 0.01;
    const grandTotal = totalAmount + tax;

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script")
            script.src = "https://checkout.razorpay.com/v1/checkout.js"
            script.onload = () => resolve(true)
            script.onerror = () => resolve(false)
            document.body.appendChild(script)
        })
    }

    const deleteOrderOnFailure = async (orderId) => {
        try {
            await deleteOrder(orderId)
        } catch (error) {
            console.log(error)
            toast.error("Something went wrong")
        }
    }

    const completePayment = async (paymentMode) => {
        if (!CustomerName || !phonenumber) {
            toast.error("Please enter customer details")
            return;
        }
        if (CartItems.length === 0) {
            toast.error("Your cart is empty")
            return;
        }

        const orderData = {
            customerName: CustomerName,
            phonenumber: phonenumber,
            cartItems: CartItems,
            subtotal: totalAmount,
            tax: tax,
            grandtotal: grandTotal,
            paymentMethod: paymentMode.toUpperCase()
        }

        setIsProcessing(true);
        try {

            const response = await createOrder(orderData)
            const savedData = response.data
            console.log(savedData);
            console.log(response.status);
            if ((response.status === 201 || response.status === 202) && paymentMode === 'cash') {
                toast.success("Cash received")
                setOrderDetails(savedData)
            } else if ((response.status === 201 || response.status === 202) && paymentMode === 'upi') {
                const razorpayLoaded = await loadRazorpayScript()
                if (!razorpayLoaded) {
                    toast.error("Unable to load razorpay")
                    await deleteOrderOnFailure(savedData.orderId)
                    return
                }

                const razorpayResponse = await createRazorpayOrder({ amount: grandTotal, currency: 'INR' })
                const options = {
                    key: AppConstants.RAZORPAY_KEY_ID,
                    amount: razorpayResponse.data.amount,
                    currency: razorpayResponse.data.currency,
                    order_id: razorpayResponse.data.id,
                    name: 'My Retail Shop',
                    description: 'Order payment',
                    handler: async function (response) {
                        await verifyPaymentHandler(response, savedData)
                    },
                    prefill: {
                        name: CustomerName,
                        contact: phonenumber
                    },
                    theme: {
                        color: '#3399cc'
                    },
                    modal: {
                        ondismiss: async () => {
                            await deleteOrderOnFailure(savedData.orderId)
                            toast.error("Payment cancelled")
                        }
                    }
                }

                const rzp = new window.Razorpay(options)
                rzp.on("payment.failed", async (response) => {
                    await deleteOrderOnFailure(savedData.orderId)
                    toast.error("Payment failed")
                    console.error(response.error.description)
                })
                rzp.open()
            }

        } catch (error) {
            console.log(error)
            toast.error("Payment processing failed")
        } finally {
            setIsProcessing(false)
        }
    }

    const verifyPaymentHandler = async (response, savedOrder) => {
        const paymentData = {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            orderId: savedOrder.orderId
        }
        try {
            const paymentResponse = await verifyPayment(paymentData)
            if (paymentResponse.status === 200) {
                toast.success("Payment successful")
                setOrderDetails({
                    ...savedOrder,
                    paymentDetails: {
                        razorpayOrderId: response.razorpay_order_id,
                        razorpayPaymentId: response.razorpay_payment_id,
                        razorpaySignature: response.razorpay_signature
                    }
                })
            } else {
                toast.error("Payment processing failed")
            }
        } catch (error) {
            console.log(error)
            toast.error("Payment failed")
        }
    }


    return (
        <div className="text-white">
            <div className="mb-3">
                <p className="text-sm text-gray-300">
                    <span className="font-semibold text-gray-100">Customer:</span>{" "}
                    {CustomerName || "—"}
                </p>
                <p className="text-sm text-gray-300">
                    <span className="font-semibold text-gray-100">Phone:</span>{" "}
                    {phonenumber || "—"}
                </p>
            </div>

            <div className="space-y-2 border-t border-gray-600 pt-2">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Subtotal</span>
                    <span className="text-gray-100">₹ {totalAmount.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Tax (1%)</span>
                    <span className="text-gray-100">₹ {tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm font-semibold text-green-400 border-t border-gray-600 pt-2">
                    <span>Total Payable</span>
                    <span>₹ {grandTotal.toFixed(2)}</span>
                </div>
            </div>

            <div className="flex flex-col gap-4 mt-4">
                <div className="flex gap-4">
                    <button
                        className="flex-1 bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-2 rounded-lg shadow-lg transition-all cursor-pointer"
                        disabled={isProcessing}
                        onClick={() => completePayment("cash")}
                    >
                        {isProcessing ? "Processing ... " : "Pay via Cash"}
                    </button>
                    <button
                        className="flex-1 bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-2 rounded-lg shadow-lg transition-all cursor-pointer"
                        disabled={isProcessing}
                        onClick={() => completePayment("upi")}
                    >
                        {isProcessing ? "Processing ... " : "Pay via UPI"}
                    </button>
                </div>
                <button
                    className="w-full bg-linear-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold py-2 rounded-lg shadow-lg transition-all cursor-pointer"
                    onClick={placeOrder}
                    disabled={isProcessing || !orderDetails}
                >
                    Place Order
                </button>
                {
                    showpopup && (<Recipt onClose={onclose} orderDetails={{
                        ...orderDetails,
                        razorpayOrderId: orderDetails.paymentDetails?.razorpayOrderId,
                        razorpayPaymentId: orderDetails.paymentDetails?.razorpayPaymentId
                    }} onPrint={handleprintrecipt} />)
                }
            </div>
        </div >
    );
}

export default Payment;
