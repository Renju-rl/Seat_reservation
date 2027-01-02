// import { useState, useEffect } from "react";

// function AdminReservations() {

//     const [reservations, setReservations] = useState([]);
//     const [rejectionReasons, setRejectionReasons] = useState({});
//     const [loading, setLoading] = useState(true);

//     // GET ALL RESERVATIONS
//     const fetchReservations = async () => {
//         try {
//             const response = await fetch(
//                 "http://127.0.0.1:8000/api/admin/reservations"
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.detail || "Unable to load reservations");
//             }

//             // Make sure the response is an array
//             const reservationList = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.reservations)
//                     ? data.reservations
//                     : [];

//             setReservations(reservationList);

//         } catch (error) {
//             alert(error.message);
//             setReservations([]);

//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchReservations();
//     }, []);

//     // APPROVE OR REJECT RESERVATION
//     const handleDecision = async (reserveId, status) => {

//         const formData = new FormData();

//         formData.append("status", status);

//         if (status === "Rejected") {

//             const reason = rejectionReasons[reserveId];

//             if (!reason || !reason.trim()) {
//                 alert("Please enter a reason for rejection");
//                 return;
//             }

//             formData.append("rejection_reason", reason);

//         }

//         try {

//             const response = await fetch(
//                 `http://127.0.0.1:8000/api/admin/reservations/${reserveId}/decision`,
//                 {
//                     method: "PUT",
//                     body: formData
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.detail || "Unable to update reservation");
//             }

//             alert(data.message);

//             fetchReservations();

//         } catch (error) {

//             alert(error.message);

//         }
//     };

//     if (loading) {
//         return <h3>Loading reservations...</h3>;
//     }

//     return (

//         <div className="admin-reservations-container">

//             <h2>Customer Reservations</h2>

//             <button onClick={fetchReservations}>
//                 Refresh Reservations
//             </button>

//             {reservations.length === 0 ? (

//                 <p>No reservations found.</p>

//             ) : (

//                 reservations.map((reservation) => (

//                     <div
//                         className="admin-reservation-card"
//                         key={reservation.reservation_id}
//                     >

//                         <h3>
//                             Reservation #{reservation.reservation_id}
//                         </h3>

//                         <div className="admin-customer-details">

//                             <p>
//                                 <strong>Customer:</strong>{" "}
//                                 {reservation.customer_name}
//                             </p>

//                             <p>
//                                 <strong>Email:</strong>{" "}
//                                 {reservation.customer_email}
//                             </p>

//                             <p>
//                                 <strong>Phone:</strong>{" "}
//                                 {reservation.customer_phone}
//                             </p>

//                             <p>
//                                 <strong>Number of Customers:</strong>{" "}
//                                 {reservation.number_of_customers}
//                             </p>

//                             <p>
//                                 <strong>Booking Date:</strong>{" "}
//                                 {reservation.date}
//                             </p>

//                             <p>
//                                 <strong>Booking Time:</strong>{" "}
//                                 {reservation.time}
//                             </p>

//                         </div>

//                         <h4>Reserved Food Items</h4>

//                         {(Array.isArray(reservation.items) ? reservation.items : []).map((item, index) => (

//                             <div
//                                 className="admin-reservation-food"
//                                 key={index}
//                             >

//                                 <p>
//                                     <strong>Food:</strong> {item.foodname}
//                                 </p>

//                                 <p>
//                                     <strong>Category:</strong> {item.category}
//                                 </p>

//                                 <p>
//                                     <strong>Price:</strong> ₹{item.price}
//                                 </p>

//                                 <p>
//                                     <strong>Quantity:</strong> {item.quantity}
//                                 </p>

//                                 <p>
//                                     <strong>Total:</strong> ₹{item.total_price}
//                                 </p>

//                             </div>

//                         ))}

//                         <h4>
//                             Status:{" "}
//                             <span className={`reservation-status ${(reservation.status || "Pending").toLowerCase()}`}>
//                                 {reservation.status}
//                             </span>
//                         </h4>

//                         {reservation.status === "Rejected" && (

//                             <p className="rejection-message">
//                                 <strong>Rejection Reason:</strong>{" "}
//                                 {reservation.rejection_reason}
//                             </p>

//                         )}

//                         {reservation.status === "Pending" && (

//                             <div className="admin-reservation-actions">

//                                 <button className="approve-btn" onClick={() => handleDecision(reservation.reservation_id,"Approved")}>
//                                     Approve
//                                 </button>

//                                 <div className="reject-section">

//                                     <textarea
//                                         placeholder="Enter reason for rejection"
//                                         value={rejectionReasons[reservation.reservation_id] || ""}
//                                         onChange={(e) =>
//                                             setRejectionReasons({
//                                                 ...rejectionReasons,
//                                                 [reservation.reservation_id]: e.target.value
//                                             })
//                                         }
//                                     />

//                                     <button className="reject-btn"onClick={() => handleDecision(reservation.reservation_id,"Rejected")}>
//                                         Reject
//                                     </button>

//                                 </div>

//                             </div>

//                         )}

//                     </div>

//                 ))

//             )}

//         </div>

//     );

// }

// export default AdminReservations;





import { useState, useEffect } from "react";

function AdminReservations() {

    const [reservations, setReservations] = useState([]);
    const [rejectionReasons, setRejectionReasons] = useState({});
    const [loading, setLoading] = useState(true);

    // GET ALL RESERVATIONS
    const fetchReservations = async () => {

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/admin/reservations"
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Unable to load reservations");
            }

            const reservationList = Array.isArray(data)
                ? data
                : Array.isArray(data.reservations)
                    ? data.reservations
                    : [];

            setReservations(reservationList);

        } catch (error) {

            alert(error.message);
            setReservations([]);

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchReservations();
    }, []);

    // APPROVE OR REJECT RESERVATION
    const handleDecision = async (reserveId, status) => {

        const formData = new FormData();

        formData.append("status", status);

        if (status === "Rejected") {

            const reason = rejectionReasons[reserveId];

            if (!reason || !reason.trim()) {
                alert("Please enter a reason for rejection");
                return;
            }

            formData.append("rejection_reason", reason);

        }

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/admin/reservations/${reserveId}/decision`,
                {
                    method: "PUT",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Unable to update reservation");
            }

            alert(data.message);

            fetchReservations();

        } catch (error) {

            alert(error.message);

        }
    };

    if (loading) {
        return <h3>Loading reservations...</h3>;
    }

    return (

        <div className="admin-reservations-container">

            <h2 className="admin-reservations-title">
                Customer Reservations
            </h2>

            <button
                className="admin-refresh-btn"
                onClick={() => {
                    setLoading(true);
                    fetchReservations();
                }}
            >
                Refresh Reservations
            </button>

            {reservations.length === 0 ? (

                <p className="admin-empty-reservations">
                    No reservations found.
                </p>

            ) : (

                <div className="admin-reservation-table-wrapper">

                    <table className="admin-reservation-table">

                        <thead>

                            <tr>
                                <th>Reservation ID</th>
                                <th>Customer</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Customers</th>
                                <th>Booking Date</th>
                                <th>Booking Time</th>
                                <th>Food Item</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Subtotal</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                                <th>Rejection Reason</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {reservations.map((reservation) => {

                                const items = Array.isArray(reservation.items)
                                    ? reservation.items
                                    : [];

                                const totalAmount = items.reduce(
                                    (total, item) =>
                                        total + Number(item.total_price || 0),
                                    0
                                );

                                const rowCount = Math.max(items.length, 1);

                                return (

                                    items.length === 0 ? (

                                        <tr key={reservation.reservation_id}>

                                            <td>#{reservation.reservation_id}</td>
                                            <td>{reservation.customer_name}</td>
                                            <td>{reservation.customer_email}</td>
                                            <td>{reservation.customer_phone}</td>
                                            <td>{reservation.number_of_customers}</td>
                                            <td>{reservation.date}</td>
                                            <td>{reservation.time}</td>
                                            <td colSpan="5">No food items</td>
                                            <td>₹0</td>

                                            <td>
                                                <span className={`admin-table-status ${(reservation.status || "Pending").toLowerCase()}`}>
                                                    {reservation.status || "Pending"}
                                                </span>
                                            </td>

                                            <td>{reservation.rejection_reason || "-"}</td>

                                            <td>-</td>

                                        </tr>

                                    ) : (

                                        items.map((item, index) => (

                                            <tr key={`${reservation.reservation_id}-${index}`}>

                                                {index === 0 && (
                                                    <>
                                                        <td rowSpan={rowCount}>
                                                            #{reservation.reservation_id}
                                                        </td>

                                                        <td rowSpan={rowCount}>
                                                            {reservation.customer_name}
                                                        </td>

                                                        <td rowSpan={rowCount}>
                                                            {reservation.customer_email}
                                                        </td>

                                                        <td rowSpan={rowCount}>
                                                            {reservation.customer_phone}
                                                        </td>

                                                        <td rowSpan={rowCount}>
                                                            {reservation.number_of_customers}
                                                        </td>

                                                        <td rowSpan={rowCount}>
                                                            {reservation.date}
                                                        </td>

                                                        <td rowSpan={rowCount}>
                                                            {reservation.time}
                                                        </td>
                                                    </>
                                                )}

                                                <td className="admin-food-name">
                                                    {item.foodname}
                                                </td>

                                                <td>
                                                    {item.category}
                                                </td>

                                                <td>
                                                    ₹{item.price}
                                                </td>

                                                <td>
                                                    {item.quantity}
                                                </td>

                                                <td>
                                                    ₹{item.total_price}
                                                </td>

                                                {index === 0 && (
                                                    <>
                                                        <td rowSpan={rowCount}>
                                                            <strong>
                                                                ₹{totalAmount}
                                                            </strong>
                                                        </td>

                                                        <td rowSpan={rowCount}>
                                                            <span className={`admin-table-status ${(reservation.status || "Pending").toLowerCase()}`}>
                                                                {reservation.status || "Pending"}
                                                            </span>
                                                        </td>

                                                        <td rowSpan={rowCount}>
                                                            {reservation.status === "Rejected"
                                                                ? reservation.rejection_reason || "Not provided"
                                                                : "-"
                                                            }
                                                        </td>

                                                        <td rowSpan={rowCount}>

                                                            {reservation.status === "Pending" ? (

                                                                <div className="admin-table-actions">

                                                                    <button
                                                                        className="admin-table-approve"
                                                                        onClick={() =>
                                                                            handleDecision(
                                                                                reservation.reservation_id,
                                                                                "Approved"
                                                                            )
                                                                        }
                                                                    >
                                                                        Approve
                                                                    </button>

                                                                    <textarea
                                                                        className="admin-table-reason"
                                                                        placeholder="Rejection reason"
                                                                        value={
                                                                            rejectionReasons[reservation.reservation_id] || ""
                                                                        }
                                                                        onChange={(e) =>
                                                                            setRejectionReasons({
                                                                                ...rejectionReasons,
                                                                                [reservation.reservation_id]: e.target.value
                                                                            })
                                                                        }
                                                                    />

                                                                    <button
                                                                        className="admin-table-reject"
                                                                        onClick={() =>
                                                                            handleDecision(
                                                                                reservation.reservation_id,
                                                                                "Rejected"
                                                                            )
                                                                        }
                                                                    >
                                                                        Reject
                                                                    </button>

                                                                </div>

                                                            ) : (

                                                                <span className="admin-no-action">
                                                                    Completed
                                                                </span>

                                                            )}

                                                        </td>
                                                    </>
                                                )}

                                            </tr>

                                        ))

                                    )

                                );

                            })}

                        </tbody>

                    </table>

                </div>

            )}

        </div>

    );

}

export default AdminReservations;