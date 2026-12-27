import { useState } from "react";

function CartPage({ items, onUpdateQuantity, onRemove, onProceed, onCancel }) {

    const [numUser, setNumUser] = useState(1);
    const [bookingDate, setBookingDate] = useState('');
    const [bookingTime, setBookingTime] = useState('');

    // Calculate total price
    const totalPrice = (items || []).reduce(
        (total, item) => total + (item.price * item.quantity),
        0
    );

    // Get today's date
    const today = new Date();

    const minDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0')
    ].join('-');

    // Increase quantity
    const increaseQuantity = (foodId, quantity) => {
        onUpdateQuantity(foodId, quantity + 1);
    };

    // Decrease quantity
    const decreaseQuantity = (foodId, quantity) => {

        if (quantity > 1) {
            onUpdateQuantity(foodId, quantity - 1);
        }

    };

    // Proceed to BuyPage
    const handleProceed = (e) => {

        e.preventDefault();

        onProceed({
            numUser,
            bookingDate,
            bookingTime
        });

    };

    if (!items || items.length === 0) {

        return (
            <div className="cart-page-container">

                <div className="cart-page-card">

                    <h2>Your Cart</h2>

                    <p>Your cart is empty. Please select some food items.</p>

                    <button
                        className="cart-cancel-btn"
                        onClick={onCancel}
                    >
                        Back to Home
                    </button>

                </div>

            </div>
        );

    }

    return (

        <div className="cart-page-container">

            <div className="cart-page-card">

                <h2>Your Shopping Cart</h2>

                <p>Review your selected food items.</p>

                {/* Display selected food items */}
                <div className="cart-items-list">

                    {items.map((food) => (

                        <div className="cart-food-details" key={food.id}>

                            {/* Food Image */}
                            {food.food_image && (

                                <img
                                    src={`http://127.0.0.1:8000/${food.food_image}`}
                                    alt={food.foodname}
                                    width="90"
                                    height="90"
                                    style={{
                                        objectFit: "cover",
                                        borderRadius: "10px"
                                    }}
                                />

                            )}

                            <div className="cart-food-info">

                                <h3>{food.foodname}</h3>

                                <p>
                                    Category: {food.food_category}
                                </p>

                                <p>
                                    Price: ₹{food.price}
                                </p>

                                <p>
                                    Subtotal: ₹{food.price * food.quantity}
                                </p>

                            </div>

                            {/* Quantity Controls */}
                            <div className="cart-quantity">

                                <button
                                    type="button"
                                    onClick={() =>
                                        decreaseQuantity(food.id, food.quantity)
                                    }
                                >
                                    -
                                </button>

                                <span>{food.quantity}</span>

                                <button
                                    type="button"
                                    onClick={() =>
                                        increaseQuantity(food.id, food.quantity)
                                    }
                                >
                                    +
                                </button>

                            </div>

                            {/* Remove Food */}
                            <button
                                type="button"
                                className="cart-remove-btn"
                                onClick={() => onRemove(food.id)}
                            >
                                Remove
                            </button>

                        </div>

                    ))}

                </div>

                {/* Total Price */}
                <div className="cart-total">

                    <h3>
                        Total Amount: ₹{totalPrice}
                    </h3>

                </div>

                {/* Booking Details */}
                <form onSubmit={handleProceed}>

                    <h3>Booking Details</h3>

                    <div className="cart-form-group">

                        <label>Number of Customers</label>

                        <input
                            type="number"
                            min="1"
                            value={numUser}
                            onChange={(e) => setNumUser(e.target.value)}
                            required
                        />

                    </div>

                    <div className="cart-form-group">

                        <label>Booking Date</label>

                        <input
                            type="date"
                            value={bookingDate}
                            onChange={(e) => setBookingDate(e.target.value)}
                            min={minDate}
                            required
                        />

                    </div>

                    <div className="cart-form-group">

                        <label>Booking Time</label>

                        <input
                            type="time"
                            value={bookingTime}
                            onChange={(e) => setBookingTime(e.target.value)}
                            required
                        />

                    </div>

                    {/* Cart Actions */}
                    <div className="cart-form-actions">

                        <button
                            type="submit"
                            className="cart-confirm-btn"
                        >
                            Proceed to Reservation
                        </button>

                        <button
                            type="button"
                            className="cart-cancel-btn"
                            onClick={onCancel}
                        >
                            Continue Shopping
                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default CartPage;