import React, { useState, useRef, useEffect } from "react";
import "./Chatbot.css";

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);

    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "Hello! Welcome to RL-CUBE. 😊 How can I help you today?"
        }
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef(null);

    // Automatically scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    // Send message to FastAPI
    const sendMessage = async () => {
        if (!input.trim() || loading) return;

        const userMessage = input.trim();

        setMessages((previous) => [
            ...previous,
            {
                sender: "user",
                text: userMessage
            }
        ]);

        setInput("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/chatbot",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "accept": "application/json"
                    },
                    body: JSON.stringify({
                        message: userMessage
                    })
                }
            );

            if (!response.ok) {
                throw new Error("Something went wrong");
            }

            const data = await response.json();

            setMessages((previous) => [
                ...previous,
                {
                    sender: "bot",
                    text: data.reply,
                    foods: data.foods || []
                }
            ]);

        } catch (error) {
            setMessages((previous) => [
                ...previous,
                {
                    sender: "bot",
                    text: "Sorry! I couldn't connect to the server. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    // Send message when Enter is pressed
    const handleKeyPress = (event) => {
        if (event.key === "Enter") {
            sendMessage();
        }
    };

    return (
        <div className="chatbot-container">

            {/* Chatbot Open Button */}
            {!isOpen && (
                <button
                    className="chatbot-toggle"
                    onClick={() => setIsOpen(true)}
                >
                    💬
                </button>
            )}

            {/* Chatbot Window */}
            {isOpen && (
                <div className="chatbot-window">

                    {/* Header */}
                    <div className="chatbot-header">

                        <div>
                            <h3>RL-CUBE Assistant</h3>
                            <span>● Online</span>
                        </div>

                        <button
                            className="chatbot-close"
                            onClick={() => setIsOpen(false)}
                        >
                            ×
                        </button>

                    </div>

                    {/* Messages */}
                    <div className="chatbot-messages">

                        {messages.map((message, index) => (

                            <div
                                key={index}
                                className={`chat-message ${message.sender}`}
                            >

                                <div className="message-text">
                                    {message.text}
                                </div>

                                {/* Recommended Food Items */}
                                {message.foods && message.foods.length > 0 && (

                                    <div className="chat-food-list">

                                        {message.foods.map((food) => (

                                            <div
                                                className="chat-food-card"
                                                key={food.id}
                                            >

                                                <h4>{food.foodname}</h4>

                                                <p>
                                                    Category: {food.category}
                                                </p>

                                                <p>
                                                    Price: ₹{food.price}
                                                </p>

                                                <p>
                                                    Spice Level: {food.spice_level}
                                                </p>

                                                <p>
                                                    Serves: {food.serves_people} Person(s)
                                                </p>

                                                {food.description && (
                                                    <p>{food.description}</p>
                                                )}

                                            </div>

                                        ))}

                                    </div>

                                )}

                            </div>

                        ))}

                        {loading && (
                            <div className="chat-message bot">
                                <div className="message-text">
                                    Typing...
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />

                    </div>

                    {/* Input Area */}
                    <div className="chatbot-input-area">

                        <input
                            type="text"
                            placeholder="Ask something about food..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyPress}
                            disabled={loading}
                        />

                        <button
                            onClick={sendMessage}
                            disabled={loading || !input.trim()}
                        >
                            ➤
                        </button>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Chatbot;