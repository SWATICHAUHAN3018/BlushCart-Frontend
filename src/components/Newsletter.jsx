
import React, { useState } from "react";
import { FaRegEnvelope, FaArrowRight, FaHeart } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa6";
import { GiRoundStar } from "react-icons/gi";
import "../styles/Newsletter.css";

const Newsletter = () => {

    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            return;
        }

        // Backend API integration next
        console.log("Newsletter Email:", email);
    };

    return (
        <section className="newsletter-section">

            <div className="newsletter-card">

                <div className="newsletter-decoration newsletter-heart">
                    <FaRegHeart />
                </div>

                <div className="newsletter-decoration newsletter-sparkle">
                    <GiRoundStar />
                </div>

                <div className="newsletter-content">

                    <div className="newsletter-icon">
                        <FaRegEnvelope />
                    </div>

                    <span className="newsletter-tag">
                        A LITTLE LOVE LETTER ♡
                    </span>

                    <h2>
                        A Little Love in
                        <span> Your Inbox.</span>
                    </h2>

                    <p>
                        Get the latest fashion drops, dreamy new
                        collections and exclusive offers delivered
                        straight to your inbox.
                    </p>

                    <form
                        className="newsletter-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="newsletter-input">
                            <FaRegEnvelope />

                            <input
                                type="email"
                                placeholder="Enter your email address..."
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit">
                            Subscribe
                            <FaArrowRight />
                        </button>

                    </form>

                    <div className="newsletter-note">
                        <FaHeart />
                        <span>
                            Made with love. No spam, ever.
                        </span>
                    </div>

                </div>

                <div className="newsletter-bottom-text">
                    STAY PRETTY · STAY INSPIRED · STAY BLUSHCART
                </div>

            </div>

        </section>
    );
};

export default Newsletter;
