
import React from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "../../styles/HeelsHero.css";

const HeelsHero = () => {

    const navigate = useNavigate();

    return (
        <section className="heels-muse">

            <img
                className="heels-muse-image"
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1800"
                alt="Luxury heels collection"
            />

            <div className="heels-muse-overlay">

                <span className="heels-muse-label">
                    THE HEELS COLLECTION — 2026
                </span>

                <h1>
                    A Little
                    <br />
                    <i>Obsessed.</i>
                </h1>

                <p>
                    Because the right pair changes everything.
                </p>

                <button
                    onClick={() => navigate("/shop?mainCategory=heels")}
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

export default HeelsHero;
