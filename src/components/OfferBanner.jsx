import React from "react";
import { FaArrowRight } from "react-icons/fa";
import "../styles/OfferBanner.css";

const OfferBanner = () => {

    return (
        <section className="offer-section">

            <div className="offer-content">

                <span className="offer-label">
                    BLUSHCART PRESENTS · THE GLOBAL EDIT
                </span>

                <h2>
                    Style has no
                    <span> boundaries.</span>
                </h2>

                <p>
                    From timeless Indian elegance to modern
                    international fashion. Discover your next
                    favourite look.
                </p>

                <div className="offer-discount">
                    <span>EXCLUSIVE OFFER</span>
                    <h3>FLAT 30% OFF</h3>
                    <small>ON SELECTED STYLES</small>
                </div>

                <button className="offer-btn">
                    Discover Collection
                    <FaArrowRight />
                </button>

                <span className="offer-note">
                    A little something special, just for you ♡
                </span>

            </div>

            <div className="offer-image">

                <img
                    src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200"
                    alt="Luxury fashion editorial"
                />

                <div className="offer-image-text">
                    <span>THE NEW ERA OF</span>
                    <h3>Fashion</h3>
                </div>

            </div>

            <span className="offer-decoration">✿</span>

        </section>
    );
};

export default OfferBanner;
