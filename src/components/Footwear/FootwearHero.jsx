import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "../../styles/HeelsHero.css";

const FootwearHero = () => {

    const navigate = useNavigate();

    return (
        <section className="heels-muse">

            <img
                className="heels-muse-image"
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1800"
                alt="Footwear collection"
            />

            <div className="heels-muse-overlay">

                <span className="heels-muse-label">
                    THE FOOTWEAR COLLECTION — 2026
                </span>

                <h1>
                    Step Into
                    <br />
                    <i>Style.</i>
                </h1>

                <p>
                    Every step deserves a little extra style.
                </p>

                <button
                    onClick={() => navigate("/shop?mainCategory=footwear")}
                >
                    SHOP THE COLLECTION
                    <FaArrowRight />
                </button>

            </div>

            <span className="heels-muse-caption">
                BLUSHCART ♡
            </span>

        </section>
    );
};

export default FootwearHero;