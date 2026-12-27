function BuyPage({ items, bookingDetails, onCancel, onConfirm }) {

    // Calculate total reservation amount
    const totalPrice = items.reduce(
        (total, item) => total + (item.price * item.quantity),
        0
    );

    if (!items || items.length === 0) {
        return <h3>No food selected</h3>;
    }

    if (!bookingDetails) {
        return <h3>Booking details not found</h3>;
    }

    return (

        <div className="buy-page-container">

            <div className="buy-page-card">

                <h2 className="buy-page-title">
                    Reservation Confirmation
                </h2>

                {/* Selected Food Items */}
                <div className="buy-food-details">

                    <h3>Selected Food Items</h3>

                    {items.map((food) => (

                        <div key={food.id} className="buy-food-item">

                            <h4>{food.foodname}</h4>

                            <p>
                                Category: {food.food_category}
                            </p>

                            <p>
                                Price: ₹{food.price}
                            </p>

                            <p>
                                Quantity: {food.quantity}
                            </p>

                            <p>
                                Subtotal: ₹{food.price * food.quantity}
                            </p>

                        </div>

                    ))}

                    <div className="buy-total">

                        <span>Total Reservation Amount:</span>

                        ₹{totalPrice}

                    </div>

                </div>

                {/* Booking Details */}
                <div className="buy-booking-details">

                    <h3>Booking Information</h3>

                    <p>
                        <strong>Number of Customers:</strong>{' '}
                        {bookingDetails.numUser}
                    </p>

                    <p>
                        <strong>Booking Date:</strong>{' '}
                        {bookingDetails.bookingDate}
                    </p>

                    <p>
                        <strong>Booking Time:</strong>{' '}
                        {bookingDetails.bookingTime}
                    </p>

                </div>

                {/* Action Buttons */}
                <div className="buy-page-actions">

                    <button
                        type="button"
                        className="buy-cancel-btn"
                        onClick={onCancel}
                    >
                        Back to Cart
                    </button>

                    <button
                        type="button"
                        className="buy-confirm-btn"
                        onClick={onConfirm}
                    >
                        Confirm Reservation
                    </button>

                </div>

            </div>

        </div>

    );
}

export default BuyPage;