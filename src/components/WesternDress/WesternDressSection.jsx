
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "../../styles/BeautySection.css";

const westernCategories = [
    {
        id: 1,
        name: "Bodycon Dresses",
        description: "Sleek fits for stunning moments",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800",
        path: "/shop?mainCategory=western-wear&category=bodycon-dresses"
    },
    {
        id: 2,
        name: "Mini Dresses",
        description: "Cute, playful and party ready",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        path: "/shop?mainCategory=western-wear&category=mini-dresses"
    },
    {
        id: 3,
        name: "A-Line Dresses",
        description: "Flattering silhouettes for every occasion",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800",
        path: "/shop?mainCategory=western-wear&category=a-line-dresses"
    },
    {
        id: 4,
        name: "Off-Shoulder Dresses",
        description: "Chic styles with a little extra charm",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800",
        path: "/shop?mainCategory=western-wear&category=off-shoulder-dresses"
    },
    {
        id: 5,
        name: "Slip & Satin Dresses",
        description: "Elegant looks with dreamy vibes",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
        path: "/shop?mainCategory=western-wear&category=Slip-Satin-Dresses"
    },
    {
        id: 6,
        name: "Party & Evening Dresses",
        description: "Make every entrance unforgettable",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800",
        path: "/shop?mainCategory=western-wear&category=party-evening-dresses"
    }
];

const WesternDressSection = () => {

    return (

        <section className="beauty-category-section">

            <div className="beauty-section-heading">

                <div>

                    <span>♡ YOUR WESTERN STYLE DESTINATION</span>

                    <h2>
                        Explore Western <i>Styles</i>
                    </h2>

                    <p>
                        Discover your style, one pretty outfit at a time.
                    </p>

                </div>

                <Link
                    to="/shop?mainCategory=western-wear"
                    className="beauty-view-all"
                >
                    VIEW ALL COLLECTIONS
                    <FaArrowRight />
                </Link>

            </div>

            <div className="beauty-category-grid">

                {westernCategories.map((category) => (

                    <Link
                        to={category.path}
                        className="beauty-category-card"
                        key={category.id}
                    >

                        <div className="beauty-category-image">

                            <img
                                src={category.image}
                                alt={category.name}
                                loading="lazy"
                            />

                            <span className="beauty-category-arrow">
                                <FaArrowRight />
                            </span>

                        </div>

                        <h3>{category.name}</h3>

                        <p>{category.description}</p>

                    </Link>

                ))}

            </div>

        </section>

    );
};

export default WesternDressSection;
