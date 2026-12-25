import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "../../styles/ClothingSection.css";


const clothingCategories = [
    {
        id: 1,
        name: "Daily Wear",
        description: "Your everyday style essentials",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
        path: "/shop?mainCategory=clothing&category=daily-wear"
    },
    {
        id: 2,
        name: "Office Wear",
        description: "Look confident, feel beautiful",
        image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800",
        path: "/shop?mainCategory=clothing&category=office-wear"

    },
    {
        id: 3,
        name: "Activewear",
        description: "Move with confidence",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
        path: "/shop?mainCategory=clothing&category=activewear"
    },
    {
        id: 4,
        name: "Party Wear",
        description: "Made for your special moments",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
        path: "/shop?mainCategory=clothing&category=party-wear"

    },
    {
        id: 5,
        name: "Nightwear",
        description: "Comfort is always in style",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800",
        path: "/shop?mainCategory=clothing&category=nightwear"
    },
    {
        id: 6,
        name: "Casual Wear",
        description: "Easy outfits for lovely days",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
        path: "/shop?mainCategory=clothing&category=casual-wear"
    },
    {
        id: 7,
        name: "Winter Wear",
        description: "Cosy looks, endless charm",
        image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=800",
        path: "/shop?mainCategory=clothing&category=winter-wear"
    },
    {
        id: 8,
        name: "Travel Wear",
        description: "Style that travels with you",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
        path: "/shop?mainCategory=clothing&category=travel-wear"
    }
];


const ClothingSection = () => {

    return (
        <section className="clothing-section">

            {/* Heading */}

            <div className="clothing-section-heading">

                <div>
                    <span className="clothing-subheading">
                        ♡ MADE FOR EVERY VERSION OF YOU
                    </span>

                    <h2>
                        Shop Her <span>Wardrobe</span>
                    </h2>

                    <p>
                        From everyday essentials to special occasions,
                        discover outfits for every moment.
                    </p>
                </div>

                <Link to="/shop?mainCategory=clothing" className="clothing-view-all">
                    VIEW ALL COLLECTIONS
                    <FaArrowRight />
                </Link>

            </div>

            {/* Category Cards */}

            <div className="clothing-grid">

                {clothingCategories.map((category) => (

                    <Link
                        to={category.path}
                        className="clothing-card"
                        key={category.id}
                    >

                        <div className="clothing-card-image">

                            <img
                                src={category.image}
                                alt={`Women's ${category.name}`}
                                loading="lazy"
                            />

                            <div className="clothing-card-overlay">
                                <span>EXPLORE COLLECTION</span>
                                <FaArrowRight />
                            </div>

                        </div>

                        <div className="clothing-card-details">

                            <div>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                            </div>

                            <span className="clothing-card-icon">
                                ↗
                            </span>

                        </div>

                    </Link>

                ))}

            </div>

        </section>
    );
};

export default ClothingSection;
