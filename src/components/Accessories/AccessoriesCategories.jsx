import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/AccessoriesCategories.css";

const categories = [
    {
        id: 1,
        name: "Jewellery",
        slug: "jewellery",
        description: "A little sparkle goes a long way",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600",
        tag: "PRETTY SPARKLES"
    },
    {
        id: 2,
        name: "Sunglasses",
        slug: "sunglasses",
        description: "Your sunshine essentials",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
        tag: "COOL GIRL VIBES"
    },
    {
        id: 3,
        name: "Watches",
        slug: "watches",
        description: "Timeless little treasures",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
        tag: "TIMELESS STYLE"
    },
    {
        id: 4,
        name: "Hair Accessories",
        slug: "hair-accessories",
        description: "Cute details for cute days",
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600",
        tag: "THE CUTE CLUB"
    },
    {
        id: 5,
        name: "Belts",
        slug: "belts",
        description: "The perfect finishing touch",
        image: "https://images.unsplash.com/photo-1624222247344-550fb8b0e4c8?w=600",
        tag: "STYLE IT UP"
    },

    {
        id: 7,
        name: "Charms & Keychains",
        slug: "charms",
        description: "Make everything more personal",
        image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=600",
        tag: "LITTLE JOYS"
    },
    {
        id: 9,
        name: "Caps & Hats",
        slug: "caps-hats",
        description: "A whole new kind of cool",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600",
        tag: "STREET STYLE"
    },
    {
        id: 10,
        name: "Cute Essentials",
        slug: "cute-essentials",
        description: "Cute from head to toe",
        image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600",
        tag: "COZY CUTIES"
    }

];

const AccessoriesCategories = () => {

    const navigate = useNavigate();

    const handleCategoryClick = (slug) => {
        navigate(
            `/shop?mainCategory=accessories&category=${slug}`
        );
    };

    return (
        <section className="accessories-categories">

            <div className="accessories-category-heading">

                <span>✧ CURATED WITH LOVE ✧</span>

                <h2>
                    The Little Things
                    <span> We Love ♡</span>
                </h2>

                <p>
                    It's the little details that make
                    your style a whole lot prettier.
                </p>

            </div>


            <div className="accessories-category-grid">

                {categories.map((category, index) => (

                    <div
                        className="accessory-category-card"
                        key={category.id}
                        onClick={() =>
                            handleCategoryClick(category.slug)
                        }
                    >

                        <div className="accessory-category-image">

                            <img
                                src={category.image}
                                alt={category.name}
                                loading="lazy"
                            />

                            <span className="accessory-category-number">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="accessory-category-tag">
                                {category.tag}
                            </span>

                            <div className="accessory-category-arrow">
                                ↗
                            </div>

                        </div>

                        <div className="accessory-category-info">

                            <div>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                            </div>

                            <span className="accessory-category-heart">
                                ♡
                            </span>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
};

export default AccessoriesCategories;
