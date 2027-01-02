import './App.css';
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import Home from './components/Home';
import NavBar from './components/Navbar';
import Authentication from './components/Authentication';
import AdminPage from './components/AdminPage';
import Reservation from './components/Reservation';
import BuyPage from './components/BuyPage';
import CartPage from './components/CartPage';
import AdminReservations from './components/AdminReservations';
import Chatbot from "./components/Chatbot";

function App() {

    const [admin, setAdmin] = useState(() => {
        return JSON.parse(localStorage.getItem('admin')) || null;
    });

    const [user, setUser] = useState(() => {
        return JSON.parse(localStorage.getItem('user')) || null;
    });

    const [error, setError] = useState('');

    const [page, setPage] = useState('home');

    const [reservations, setReservations] = useState([]);

    // Cart now stores multiple food items
    const [cart, setCart] = useState([]);

    const [bookingDetails, setBookingDetails] = useState(null);

    // LOGIN
    const handleLogin = async (username, password) => {

        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);

        try {

            const response = await fetch('http://127.0.0.1:8000/api/login', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Login failed');
            }

            if (data.role === 'admin') {

                setAdmin(data);
                localStorage.setItem('admin', JSON.stringify(data));
                localStorage.removeItem('user');

            } else if (data.role === 'user') {

                setUser(data);
                localStorage.setItem('user', JSON.stringify(data));
                localStorage.removeItem('admin');

            }

            setError('');

        } catch (error) {
            setError(error.message);
        }
    };

    // REGISTER
    const handleRegister = async (name, email, number, password) => {

        const formData = new FormData();

        formData.append('username', name);
        formData.append('email', email);
        formData.append('ph_number', number);
        formData.append('password', password);

        try {

            const response = await fetch('http://127.0.0.1:8000/api/register', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Registration failed');
            }

            alert(data.message || 'Registration successful');
            setError('');

        } catch (error) {
            setError(error.message);
        }
    };

    // LOGOUT
    const handleLogout = () => {

        setAdmin(null);
        setUser(null);

        localStorage.removeItem('admin');
        localStorage.removeItem('user');

        setReservations([]);
        setCart([]);
        setPage('home');
        setError('');
    };

    // ADD FOOD TO CART
    const handleReserve = (food) => {

        setCart(prevCart => {

            const existingFood = prevCart.find(
                item => item.id === food.id
            );

            if (existingFood) {

                return prevCart.map(item =>
                    item.id === food.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );

            }

            return [
                ...prevCart,
                {
                    ...food,
                    quantity: 1
                }
            ];

        });

        setPage('cart');
        setError('');
    };

    // UPDATE FOOD QUANTITY
    const handleUpdateQuantity = (foodId, quantity) => {

        setCart(prevCart =>
            prevCart.map(item =>
                item.id === foodId
                    ? { ...item, quantity: Number(quantity) }
                    : item
            )
        );
    };

    // REMOVE FOOD FROM CART
    const handleRemoveFromCart = (foodId) => {

        setCart(prevCart =>
            prevCart.filter(item => item.id !== foodId)
        );
    };

    // VIEW RESERVATIONS
    const fetchReservations = async () => {

        if (!user) return;

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/hotel/view/${user.user_id}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to load reservations');
            }

            const formattedData = data.map(item => ({
                id: item.id,
                reserve_id: item.reserve_id,
                foodname: item.Name,
                price: item.Price,
                food_category: item.Category,
                customer: item.Customer,
                numberOfCustomers: item['Number of Customer'],
                quantity: item['Food Quantity'],
                date: item.Date,
                time: item.Time,
                totalPrice: item['Total Price'],
                status: item.Status,
                rejectionReason: item['Rejection Reason']
            }));

            setReservations(formattedData);

        } catch (error) {
            setError(error.message);
        }
    };

    // PROCEED FROM CART TO BUY PAGE
    const handleProceedToBuy = (details) => {
        setBookingDetails(details);
        setPage('buy');
    };

    
    // CONFIRM RESERVATION
    const handleConfirmReservation = async () => {

        if (!user || cart.length === 0 || !bookingDetails) {
            setError('Please complete your reservation details');
            return;
        }

        try {

            const firstFood = cart[0];

            const formData = new FormData();

            formData.append('num_user', bookingDetails.numUser);
            formData.append('food_qty', firstFood.quantity);
            formData.append('b_date', bookingDetails.bookingDate);
            formData.append('b_time', bookingDetails.bookingTime);

            const response = await fetch(
                `http://127.0.0.1:8000/api/hotel/reserve/${user.user_id}/${firstFood.id}`,
                {
                    method: 'POST',
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Reservation failed');
            }

            const reserveId = data.reserve_id;

            // Add remaining food items to the same reservation
            for (let i = 1; i < cart.length; i++) {

                const item = cart[i];

                const foodForm = new FormData();
                foodForm.append('food_qty', item.quantity);

                const addResponse = await fetch(
                    `http://127.0.0.1:8000/api/hotel/add/${reserveId}/${item.id}`,
                    {
                        method: 'POST',
                        body: foodForm
                    }
                );

                const addData = await addResponse.json();

                if (!addResponse.ok) {
                    throw new Error(addData.detail || 'Unable to add food item');
                }
            }

            alert('Reservation submitted successfully. Waiting for admin approval.');

            setCart([]);
            setBookingDetails(null);

            await fetchReservations();

            setPage('reservations');

        } catch (error) {

            setError(error.message);
            alert(error.message);

        }
    };

    // DELETE RESERVATION ITEM
    const handleDelete = async (reservationId) => {

        try {
            const response = await fetch(
                `http://127.0.0.1:8000/api/hotel/delete/${reservationId}`,
                {
                    method: 'DELETE'
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Delete failed');
            }

            alert(data.message);

            setReservations(prev =>
                prev.filter(item => item.id !== reservationId)
            );

        } catch (error) {
            setError(error.message);
        }
    };

    // OPEN RESERVATIONS
    const handleOpenReservations = async () => {
        await fetchReservations();
        setPage('reservations');
    };

    return (

        <div className="App">

            {!admin && !user ? (

                <Authentication onlogin={handleLogin} onRegister={handleRegister} setError={setError} error={error}/>
            ) : (
                <>
                    <NavBar
                        user={user}
                        admin={admin}
                        onlogout={handleLogout}
                        onHome={() => setPage('home')}

                        onReservation={async () => {

                            if (admin) {
                                setPage('admin-reservations');
                            } else {
                                await handleOpenReservations();
                            }

                        }}

                        onUpdate={() => setPage('admin')}
                        toBuy={() => setPage('cart')}
                    />

                    {admin ? (
                        <>

                            {page === 'home' && (
                                <Home onReserve={handleReserve} />
                            )}

                            {page === 'admin' && (
                                <AdminPage adminId={admin.admin_id} />
                            )}

                            {page === 'admin-reservations' && (
                                <AdminReservations />
                            )}

                        </>
                    ) : (
                        <>
                            {page === 'home' && (
                                <Home onReserve={handleReserve} />
                            )}

                            {page === 'cart' && (
                                <CartPage
                                    items={cart}
                                    onUpdateQuantity={handleUpdateQuantity}
                                    onRemove={handleRemoveFromCart}
                                    onProceed={handleProceedToBuy}
                                    onCancel={() => setPage('home')}
                                />
                            )}

                            {page === 'buy' && (
                                <BuyPage
                                    items={cart}
                                    bookingDetails={bookingDetails}
                                    onCancel={() => setPage('cart')}
                                    onConfirm={handleConfirmReservation}
                                />
                            )}

                            {page === 'reservations' && (
                                <Reservation Reserv={reservations} onDelete={handleDelete}/>
                            )}

                        </>

                    )}

                </>

            )}

            {(admin || user) && error && (
                <p className="error-message">{error}</p>
            )}
            {(admin || user) && <Chatbot userId={user?.user_id} />}
        </div>
    );
}

export default App;