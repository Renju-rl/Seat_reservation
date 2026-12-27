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

            // Make sure the response is an array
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

            <h2>Customer Reservations</h2>

            <button onClick={fetchReservations}>
                Refresh Reservations
            </button>

            {reservations.length === 0 ? (

                <p>No reservations found.</p>

            ) : (

                reservations.map((reservation) => (

                    <div
                        className="admin-reservation-card"
                        key={reservation.reservation_id}
                    >

                        <h3>
                            Reservation #{reservation.reservation_id}
                        </h3>

                        <div className="admin-customer-details">

                            <p>
                                <strong>Customer:</strong>{" "}
                                {reservation.customer_name}
                            </p>

                            <p>
                                <strong>Email:</strong>{" "}
                                {reservation.customer_email}
                            </p>

                            <p>
                                <strong>Phone:</strong>{" "}
                                {reservation.customer_phone}
                            </p>

                            <p>
                                <strong>Number of Customers:</strong>{" "}
                                {reservation.number_of_customers}
                            </p>

                            <p>
                                <strong>Booking Date:</strong>{" "}
                                {reservation.date}
                            </p>

                            <p>
                                <strong>Booking Time:</strong>{" "}
                                {reservation.time}
                            </p>

                        </div>

                        <h4>Reserved Food Items</h4>

                        {(Array.isArray(reservation.items) ? reservation.items : []).map((item, index) => (

                            <div
                                className="admin-reservation-food"
                                key={index}
                            >

                                <p>
                                    <strong>Food:</strong> {item.foodname}
                                </p>

                                <p>
                                    <strong>Category:</strong> {item.category}
                                </p>

                                <p>
                                    <strong>Price:</strong> ₹{item.price}
                                </p>

                                <p>
                                    <strong>Quantity:</strong> {item.quantity}
                                </p>

                                <p>
                                    <strong>Total:</strong> ₹{item.total_price}
                                </p>

                            </div>

                        ))}

                        <h4>
                            Status:{" "}
                            <span className={`reservation-status ${(reservation.status || "Pending").toLowerCase()}`}>
                                {reservation.status}
                            </span>
                        </h4>

                        {reservation.status === "Rejected" && (

                            <p className="rejection-message">
                                <strong>Rejection Reason:</strong>{" "}
                                {reservation.rejection_reason}
                            </p>

                        )}

                        {reservation.status === "Pending" && (

                            <div className="admin-reservation-actions">

                                <button className="approve-btn" onClick={() => handleDecision(reservation.reservation_id,"Approved")}>
                                    Approve
                                </button>

                                <div className="reject-section">

                                    <textarea
                                        placeholder="Enter reason for rejection"
                                        value={rejectionReasons[reservation.reservation_id] || ""}
                                        onChange={(e) =>
                                            setRejectionReasons({
                                                ...rejectionReasons,
                                                [reservation.reservation_id]: e.target.value
                                            })
                                        }
                                    />

                                    <button className="reject-btn"onClick={() => handleDecision(reservation.reservation_id,"Rejected")}>
                                        Reject
                                    </button>

                                </div>

                            </div>

                        )}

                    </div>

                ))

            )}

        </div>

    );

}

export default AdminReservations;