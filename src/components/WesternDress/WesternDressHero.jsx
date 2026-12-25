
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/BeautyHero.css";

const WesternDressHero = () => {

    const navigate = useNavigate();

    return (

        <section className="beauty-hero">

            <div className="beauty-hero-image">

                <img
                    src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1600"
                    alt="BlushCart Western Dress Collection"
                />

            </div>

            <div className="beauty-hero-overlay"></div>

            <div className="beauty-hero-content">

                <span className="beauty-hero-tag">
                    BLUSHCART ♡ THE WESTERN EDIT
                </span>

                <h1>
                    Dress like
                    <span> you mean it.</span>
                </h1>

                <p>
                    Discover your favourite western styles,
                    from chic everyday outfits to stunning
                    party looks.
                </p>

                <button
                    className="beauty-hero-btn"
                    onClick={() => navigate("/shop?mainCategory=western-wear")}
                >
                    Explore Western Wear
                    <span>→</span>
                </button>

                <div className="beauty-hero-note">
                    ♡ Your style, your statement.
                </div>

            </div>

            <div className="beauty-hero-flower">
                ✿
            </div>

        </section>

    );

};

export default WesternDressHero;
