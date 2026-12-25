
import React from "react";
import { useNavigate } from "react-router-dom";

const IndianWearHero = () => {

    const navigate = useNavigate();

    const handleExplore = () => {
        navigate("/shop?mainCategory=indian-wear");
    };

    return (

        <section className="beauty-hero">

            <div className="beauty-hero-image">

                <img
    src="https://ytaminzfashion.com/cdn/shop/articles/Stay_In_trend_with_pastel_1.jpg?v=1774445685"
    alt="BlushCart Indian Wear Collection"
/>

            </div>

            <div className="beauty-hero-overlay"></div>

            <div className="beauty-hero-content">

                <span className="beauty-hero-tag">
                    BLUSHCART ♡ THE ETHNIC EDIT
                </span>

                <h1>
                    Tradition meets
                    <span> your style.</span>
                </h1>

                <p>
                    From timeless ethnic classics to
                    modern desi looks, discover styles
                    that make every celebration special.
                </p>

                <button
                    className="beauty-hero-btn"
                    onClick={handleExplore}
                >
                    Explore Collection
                    <span>→</span>
                </button>

                <div className="beauty-hero-note">
                    ♡ Desi vibes, modern elegance.
                </div>

            </div>

            <div className="beauty-hero-flower">
                ✿
            </div>

        </section>

    );

};

export default IndianWearHero;
