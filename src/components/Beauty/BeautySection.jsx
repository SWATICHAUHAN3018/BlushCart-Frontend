import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "../../styles/BeautySection.css";

const beautyCategories = [
    {
        id: 1,
        name: "Skincare",
        description: "Glow starts with good care",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
        path: "/shop?mainCategory=beauty&category=skincare"
    },
    {
        id: 2,
        name: "Makeup",
        description: "Express your pretty side",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800",
        path: "/shop?mainCategory=beauty&category=makeup"

    },
    {
        id: 3,
        name: "Haircare",
        description: "Love your lovely locks",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800",
        path: "/shop?mainCategory=beauty&category=hair-care"
    },
    {
        id: 4,
        name: "Lip Care",
        description: "Little love for your lips",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800",
        path: "/shop?mainCategory=beauty&category=lip-care"
    },
    {
        id: 5,
        name: "Body Care",
        description: "Softness from head to toe",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800",
        path: "/shop?mainCategory=beauty&category=body-care"
    },
    {
        id: 6,
        name: "Fragrance",
        description: "Leave a lovely impression",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800",
        path: "/shop?mainCategory=beauty&category=fragrance"
    }
];

const BeautySection = () => {

    return (
        <section className="beauty-category-section">

            <div className="beauty-section-heading">

                <div>
                    <span>♡ YOUR BEAUTY DESTINATION</span>

                    <h2>
                        Explore Beauty <i>Essentials</i>
                    </h2>

                    <p>
                        Everything you need to feel beautiful every day.
                    </p>
                </div>

                <Link to="/shop?mainCategory=beauty" className="beauty-view-all">
                    VIEW ALL COLLECTIONS
                    <FaArrowRight />
                </Link>

            </div>

            <div className="beauty-category-grid">

                {beautyCategories.map((category) => (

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

export default BeautySection;