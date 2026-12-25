
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/BeautyHero.css";

const BeautyHero = () => {
    const navigate = useNavigate();

    return (

        <section className="beauty-hero">

            <div className="beauty-hero-image">

                <img
                    src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600"
                    alt="BlushCart Beauty Collection"
                />

            </div>

            <div className="beauty-hero-overlay"></div>

            <div className="beauty-hero-content">

                <span className="beauty-hero-tag">
                    BLUSHCART ♡ THE BEAUTY EDIT
                </span>

                <h1>
                    Beauty begins
                    <span> with you.</span>
                </h1>

                <p>
                    Discover your beauty favourites,
                    from everyday essentials to little
                    moments of glamour.
                </p>

                <button
                    className="beauty-hero-btn"
                    onClick={() => navigate("/shop?mainCategory=beauty")}
                >
                    Explore Beauty
                    <span>→</span>
                </button>

                <div className="beauty-hero-note">
                    ♡ Feel beautiful, every day.
                </div>

            </div>

            <div className="beauty-hero-flower">
                ✿
            </div>

        </section>

    );

};

export default BeautyHero;
