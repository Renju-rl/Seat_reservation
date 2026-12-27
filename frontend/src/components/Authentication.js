import { useState } from "react";

function Authentication({ onlogin, onRegister, setError, error }) {

    const [view, setView] = useState('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [number, setNumber] = useState('');
    const [password, setPassword] = useState('');

    const FormSubmit = (e) => {
        e.preventDefault();

        if (view === 'login') {
            onlogin(name, password);
        } else {
            onRegister(name, email, number, password);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                {/* LEFT SIDE */}
                <div className="auth-visual">

                    <div className="auth-visual-content">

                        <div className="coffee-icon">☕</div>

                        <h2>Find Your Perfect Taste</h2>

                        <p>
                            Discover delicious food and enjoy
                            every moment with RL-CUBE.
                        </p>

                        <div className="auth-decoration">
                            Taste the difference!
                        </div>

                    </div>

                </div>

                {/* RIGHT SIDE */}
                <div className="auth-form-section">

                    <div className="auth-header">

                        <h1 className="auth-logo">RL-CUBE</h1>

                        <h2 className="auth-heading">
                            {view === 'login'? 'Welcome Back!': 'Create Account'}
                        </h2>

                        <p className="auth-subtitle">
                            {view === 'login'? 'Please login to your account': 'Register to get started'}
                        </p>

                    </div>

                    <div className="auth-tabs">

                        <button
                            type="button"
                            className={`auth-tab ${view === 'login' ? 'active' : ''}`}
                            onClick={() => {setView('login');
                            setError('');}}>
                            Sign In
                        </button>

                        <button
                            type="button"
                            className={`auth-tab ${view === 'register' ? 'active' : ''}`}
                            onClick={() => {
                                setView('register');
                                setError('');}}>
                            Sign Up
                        </button>

                    </div>

                    <form className="auth-form" onSubmit={FormSubmit}>

                        {error && (
                            <p className="error-message">
                                {error}
                            </p>
                        )}

                        <div className="auth-form-group">

                            <label className="auth-label">
                                {view === 'login' ? 'Name' : 'Full Name'}
                            </label>

                            <input
                                className="auth-input"
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                required
                            />

                        </div>

                        {view === 'register' && (
                            <>

                                <div className="auth-form-group">

                                    <label className="auth-label">
                                        Email
                                    </label>

                                    <input
                                        className="auth-input"
                                        type="email"
                                        placeholder="Enter email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        required
                                    />

                                </div>

                                <div className="auth-form-group">

                                    <label className="auth-label">
                                        Phone Number
                                    </label>

                                    <input
                                        className="auth-input"
                                        type="tel"
                                        placeholder="Enter phone number"
                                        value={number}
                                        onChange={e => setNumber(e.target.value)}
                                        required
                                    />

                                </div>

                            </>
                        )}

                        <div className="auth-form-group">

                            <label className="auth-label">
                                Password
                            </label>

                            <input
                                className="auth-input"
                                type="password"
                                placeholder="Enter password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />

                        </div>

                        <button className="auth-submit-btn">
                            {view === 'login'
                                ? 'Sign In'
                                : 'Create Account'}
                        </button>

                    </form>

                    <div className="auth-footer">
                        <p>Welcome to RL-CUBE. Taste the difference!</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Authentication;