
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "../../styles/BeautySection.css";

const westernCategories = [
    {
        id: 1,
        name: "Bodycon Dresses",
        description: "Sleek fits for stunning moments",
        image: "https://i.pinimg.com/1200x/6f/fb/86/6ffb8640b937a94b857087f153294851.jpg",
        path: "/shop?mainCategory=western-wear&category=bodycon-dresses"
    },
    {
        id: 2,
        name: "Mini Dresses",
        description: "Cute, playful and party ready",
        image: "https://i.pinimg.com/736x/3e/97/c8/3e97c8b1b3cab20fcb871655adf783a0.jpg",
        path: "/shop?mainCategory=western-wear&category=mini-dresses"
    },
    {
        id: 3,
        name: "A-Line Dresses",
        description: "Flattering silhouettes for every occasion",
        image: "https://i.pinimg.com/736x/17/4b/c1/174bc12d74f5d905a1e6f66e6d1db7cc.jpg",
        path: "/shop?mainCategory=western-wear&category=a-line-dresses"
    },
    {
        id: 4,
        name: "Off-Shoulder Dresses",
        description: "Chic styles with a little extra charm",
        image: "https://i.pinimg.com/1200x/1f/35/77/1f357755eeedc7fb5649742e17ffecf4.jpg",
        path: "/shop?mainCategory=western-wear&category=off-shoulder-dresses"
    },
    {
        id: 5,
        name: "Slip & Satin Dresses",
        description: "Elegant looks with dreamy vibes",
        image: "https://i.pinimg.com/1200x/2b/9c/d3/2b9cd3fc4e7afaf5b75c9dec62bc04e8.jpg",
        path: "/shop?mainCategory=western-wear&category=Slip-Satin-Dresses"
    },
    {
        id: 6,
        name: "Party & Evening Dresses",
        description: "Make every entrance unforgettable",
        image: "https://i.pinimg.com/736x/a8/5d/23/a85d234564cf4fd39455f4aaf170e55b.jpg",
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
