
import React from "react";
import { useNavigate } from "react-router-dom";


const ClothingHero = () => {

    const navigate = useNavigate();

    const handleExplore = () => {
        navigate("/shop?mainCategory=clothing");
    };

    return (

        <section className="beauty-hero">

            <div className="beauty-hero-image">

                <img
                    src="https://images.openai.com/static-rsc-4/0cgDii6ZZv6fMMJI_46IeMQUEglWe5OtqNlW_BdLEzMy8KMaMQSuLdO41B3gAr9fCjMBROC3uQ702e6-qvv6bh40w03NFlKG0Q86AdiDY6sbuD_98En4PvyqQZeFwRWV4h7MJp0JqaCDGM85xp1I_wA3nJuVCwhYqZGYArqnneCAN2ZlMW-l1jVQvPoIN0Uw?purpose=fullsize"
                    alt="BlushCart Everyday Clothing Collection"
                />

            </div>

            <div className="beauty-hero-overlay"></div>

            <div className="beauty-hero-content">

                <span className="beauty-hero-tag">
                    BLUSHCART ♡ THE EVERYDAY EDIT
                </span>

                <h1>
                    Made for your
                    <span> every moment.</span>
                </h1>

                <p>
                    From busy mornings to relaxed evenings,
                    find beautiful styles that make every
                    moment feel special.
                </p>

                <button
                    className="beauty-hero-btn"
                    onClick={handleExplore}
                >
                    Explore Collection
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

export default ClothingHero;
