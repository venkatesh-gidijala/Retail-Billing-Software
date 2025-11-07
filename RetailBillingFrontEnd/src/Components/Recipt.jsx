import '../App.css'

const Recipt = ({ orderDetails, onPrint, onClose }) => {
    if (!orderDetails) return null;
    console.log(orderDetails)

    const {
        orderId,
        customerName,
        phonenumber,
        items,
        subtotal,
        tax,
        grandtotal,
        paymentMethod,
        paymentDetails,
        createAt,
    } = orderDetails;

    return (
        <div style={styles.overlay}>

            <div style={styles.popup}>
                <div style={styles.header}>
                    <h2>Billing Receipt</h2>
                    <button onClick={onClose} style={styles.closeButton} className="no-print">×</button>
                </div>

                <div style={styles.infoSection}>
                    <p><strong>Order ID:</strong> {orderId}</p>
                    <p><strong>Date:</strong> {new Date(createAt).toLocaleString()}</p>
                    <p><strong>Customer:</strong> {customerName}</p>
                    <p><strong>Phone:</strong> {phonenumber}</p>
                    <p><strong>Payment:</strong> {paymentMethod}</p>
                </div>

                {paymentMethod === "UPI" && (
                    <div style={styles.razorpayDetails}>
                        <p><strong>Razorpay Payment ID:</strong> {paymentDetails.razorpayOrderId}</p>
                        <p><strong>Razorpay Order ID:</strong> {paymentDetails.razorpayPaymentId}</p>
                    </div>
                )}

                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={{ textAlign: "left" }}>Item</th>
                            <th style={{ textAlign: "right" }}>Price</th>
                            <th style={{ textAlign: "right" }}>Qty</th>
                            <th style={{ textAlign: "right" }}>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, idx) => (
                            <tr key={idx}>
                                <td>{item.itemName}</td>
                                <td style={{ textAlign: "right" }}>₹{item.price}</td>
                                <td style={{ textAlign: "right" }}>{item.quantity}</td>
                                <td style={{ textAlign: "right" }}>₹{(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div style={styles.totals}>
                    <p><strong>Subtotal:</strong> ₹{Number(subtotal || 0).toFixed(2)}</p>
                    <p><strong>Tax:</strong> ₹{Number(tax || 0).toFixed(2)}</p>
                    <p><strong>Grand Total:</strong> ₹{Number(grandtotal || 0).toFixed(2)}</p>
                </div>


                <div style={styles.buttonContainer} className="no-print">
                    <button onClick={onPrint} style={styles.button}>Print Receipt</button>
                    <button onClick={onClose} style={{ ...styles.button, background: "#f44336", marginLeft: "10px" }}>Close</button>
                </div>
            </div>
        </div>
    );

};

const styles = {
    overlay: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
    },
    popup: {
        background: "#fff",
        color: "#333",
        padding: "30px",
        borderRadius: "12px",
        width: "650px",
        maxHeight: "90vh",
        overflowY: "auto",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        lineHeight: 1.5,
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px",
        borderBottom: "2px solid #f2f2f2",
        paddingBottom: "10px",
    },
    closeButton: {
        background: "transparent",
        border: "none",
        fontSize: "26px",
        cursor: "pointer",
    },
    infoSection: {
        marginBottom: "15px",
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        marginBottom: "20px",
    },
    totals: {
        textAlign: "right",
        marginBottom: "20px",
        fontWeight: "bold",
    },
    razorpayDetails: {
        padding: "10px",
        background: "#f9f9f9",
        border: "1px solid #ddd",
        borderRadius: "6px",
        marginBottom: "15px",
    },
    buttonContainer: {
        display: "flex",
        justifyContent: "center",
    },
    button: {
        padding: "10px 20px",
        background: "#4caf50",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s",
    },
};

export default Recipt;
