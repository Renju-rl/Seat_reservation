// function Reservation({ Reserv, onDelete }) {

//     // Group food items using reservation ID
//     const groupedReservations = Object.values(
//         (Array.isArray(Reserv) ? Reserv : []).reduce((groups, food) => {

//             const reserveId = food.reserve_id;

//             if (!groups[reserveId]) {

//                 groups[reserveId] = {
//                     reserve_id: reserveId,
//                     customer: food.customer,
//                     numberOfCustomers: food.numberOfCustomers,
//                     date: food.date,
//                     time: food.time,
//                     status: food.status || "Pending",
//                     rejectionReason: food.rejectionReason,
//                     items: [],
//                     totalPrice: 0
//                 };

//             }

//             groups[reserveId].items.push(food);

//             groups[reserveId].totalPrice += Number(food.totalPrice || 0);

//             return groups;

//         }, {})
//     );

//     return (

//         <div className="reservation-container">

//             <h2 className="reservation-title">
//                 My Reservations
//             </h2>

//             <div className="reservation-list">

//                 {groupedReservations.length === 0 ? (

//                     <p className="empty-reservation">
//                         No reservations found.
//                     </p>

//                 ) : (

//                     groupedReservations.map(reservation => (

//                         <div
//                             className="reservation-card"
//                             key={reservation.reserve_id}
//                         >

//                             <div className="reservation-card-header">

//                                 <h3>
//                                     Reservation #{reservation.reserve_id}
//                                 </h3>

//                                 <span className={`reservation-status ${reservation.status.toLowerCase()}`}>
//                                     {reservation.status}
//                                 </span>

//                             </div>

//                             <div className="reservation-details">

//                                 <p>
//                                     <span>Customer:</span>
//                                     {reservation.customer}
//                                 </p>

//                                 <p>
//                                     <span>Number of Customers:</span>
//                                     {reservation.numberOfCustomers}
//                                 </p>

//                                 <p>
//                                     <span>Booking Date:</span>
//                                     {reservation.date}
//                                 </p>

//                                 <p>
//                                     <span>Booking Time:</span>
//                                     {reservation.time}
//                                 </p>

//                             </div>

//                             <h3>Reserved Food Items</h3>

//                             {reservation.items.map(food => (

//                                 <div
//                                     className="reservation-food-item"
//                                     key={food.id}
//                                 >

//                                     <h4>{food.foodname}</h4>

//                                     <p>
//                                         Category: {food.food_category}
//                                     </p>

//                                     <p>
//                                         Price: ₹{food.price}
//                                     </p>

//                                     <p>
//                                         Quantity: {food.quantity}
//                                     </p>

//                                     <p>
//                                         Subtotal: ₹{food.totalPrice}
//                                     </p>

//                                 </div>

//                             ))}

//                             <div className="reservation-total">

//                                 <h3>
//                                     Total Amount: ₹{reservation.totalPrice}
//                                 </h3>

//                             </div>

//                             {/* Display rejection reason */}
//                             {reservation.status === "Rejected" && (

//                                 <div className="rejection-message">

//                                     <strong>Rejection Reason:</strong>

//                                     <p>{reservation.rejectionReason}</p>

//                                 </div>

//                             )}

//                             {/* Pending message */}
//                             {reservation.status === "Pending" && (

//                                 <p className="pending-message">
//                                     Your reservation is waiting for admin approval.
//                                 </p>

//                             )}

//                             {/* Approved message */}
//                             {reservation.status === "Approved" && (

//                                 <p className="approved-message">
//                                     Your reservation has been approved!
//                                 </p>

//                             )}

//                             {/* Remove reservation */}
//                             {reservation.status !== "Approved" && (

//                                 <div className="reservation-actions">

//                                     <button
//                                         className="reservation-remove-btn"
//                                         onClick={() => {

//                                             const confirmDelete = window.confirm(
//                                                 "Are you sure you want to delete this reservation?"
//                                             );

//                                             if (confirmDelete) {

//                                                 reservation.items.forEach(food => {
//                                                     onDelete(food.id);
//                                                 });

//                                             }

//                                         }}
//                                     >
//                                         Remove Reservation
//                                     </button>

//                                 </div>

//                             )}

//                         </div>

//                     ))

//                 )}

//             </div>

//         </div>

//     );

// }

// export default Reservation;



import React from "react";

function Reservation({ Reserv, onDelete }) {

    // Group food items using reservation ID
    const groupedReservations = Object.values(
        (Array.isArray(Reserv) ? Reserv : []).reduce((groups, food) => {

            const reserveId = food.reserve_id;

            if (!groups[reserveId]) {

                groups[reserveId] = {
                    reserve_id: reserveId,
                    customer: food.customer,
                    numberOfCustomers: food.numberOfCustomers,
                    date: food.date,
                    time: food.time,
                    status: food.status || "Pending",
                    rejectionReason: food.rejectionReason,
                    items: [],
                    totalPrice: 0
                };

            }

            groups[reserveId].items.push(food);

            groups[reserveId].totalPrice += Number(food.totalPrice || 0);

            return groups;

        }, {})
    );

    // Delete all food items belonging to a reservation
    const handleDelete = (reservation) => {

        const confirmDelete = window.confirm(
            `Are you sure you want to delete Reservation #${reservation.reserve_id}?`
        );

        if (confirmDelete) {

            reservation.items.forEach(food => {
                onDelete(food.id);
            });

        }
    };

    return (

        <div className="reservation-container">

            <h2 className="reservation-title">
                My Reservations
            </h2>

            {groupedReservations.length === 0 ? (

                <p className="empty-reservation">
                    No reservations found.
                </p>

            ) : (

                <div className="reservation-table-wrapper">

                    <table className="reservation-table">

                        <thead>
                            <tr>
                                <th>Reservation ID</th>
                                <th>Customer</th>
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

                            {groupedReservations.map(reservation => (

                                reservation.items.map((food, index) => (

                                    <tr key={food.id}>

                                        {index === 0 && (
                                            <>
                                                <td rowSpan={reservation.items.length}>
                                                    #{reservation.reserve_id}
                                                </td>

                                                <td rowSpan={reservation.items.length}>
                                                    {reservation.customer}
                                                </td>

                                                <td rowSpan={reservation.items.length}>
                                                    {reservation.numberOfCustomers}
                                                </td>

                                                <td rowSpan={reservation.items.length}>
                                                    {reservation.date}
                                                </td>

                                                <td rowSpan={reservation.items.length}>
                                                    {reservation.time}
                                                </td>
                                            </>
                                        )}

                                        <td className="reservation-food-name">
                                            {food.foodname}
                                        </td>

                                        <td>
                                            {food.food_category}
                                        </td>

                                        <td>
                                            ₹{food.price}
                                        </td>

                                        <td>
                                            {food.quantity}
                                        </td>

                                        <td>
                                            ₹{food.totalPrice}
                                        </td>

                                        {index === 0 && (
                                            <>
                                                <td rowSpan={reservation.items.length}>
                                                    <strong>
                                                        ₹{reservation.totalPrice}
                                                    </strong>
                                                </td>

                                                <td rowSpan={reservation.items.length}>
                                                    <span className={`reservation-status ${reservation.status.toLowerCase()}`}>
                                                        {reservation.status}
                                                    </span>
                                                </td>

                                                <td rowSpan={reservation.items.length}>
                                                    {reservation.status === "Rejected"
                                                        ? reservation.rejectionReason || "Not provided"
                                                        : "-"
                                                    }
                                                </td>

                                                <td rowSpan={reservation.items.length}>

                                                    {reservation.status !== "Approved" ? (

                                                        <button
                                                            className="reservation-remove-btn"
                                                            onClick={() => handleDelete(reservation)}
                                                        >
                                                            Remove
                                                        </button>

                                                    ) : (

                                                        <span className="no-action">
                                                            -
                                                        </span>

                                                    )}

                                                </td>
                                            </>
                                        )}

                                    </tr>

                                ))

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>

    );

}

export default Reservation;