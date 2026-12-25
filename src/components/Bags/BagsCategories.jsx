
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/AccessoriesCategories.css";

const categories = [

    {
        id: 1,
        name: "Tote Bags",
        slug: "tote-bags",
        description: "Room for everything you love",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600",
        tag: "EVERYDAY FAVOURITES"
    },
    {
        id: 2,
        name: "Shoulder Bags",
        slug: "shoulder-bags",
        description: "Effortless style on your shoulder",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
        tag: "CHIC & CLASSY"
    },
    {
        id: 3,
        name: "Sling Bags",
        slug: "sling-bags",
        description: "Cute bags for your little adventures",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",
        tag: "ON THE GO"
    },
    {
        id: 4,
        name: "Clutch Bags",
        slug: "clutch-bags",
        description: "A little glam for special moments",
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600",
        tag: "PARTY PERFECT"
    },
    {
        id: 5,
        name: "Handbags",
        slug: "handbags",
        description: "Your forever fashion companion",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600",
        tag: "TIMELESS ICONS"
    },
    {
        id: 6,
        name: "Crossbody Bags",
        slug: "crossbody-bags",
        description: "Hands-free and totally stylish",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
        tag: "STREET STYLE"
    },
    {
        id: 7,
        name: "Mini Bags",
        slug: "mini-bags",
        description: "Small bags, big fashion energy",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600",
        tag: "LITTLE CUTIES"
    },
    {
        id: 8,
        name: "Satchel Bags",
        slug: "satchel-bags",
        description: "Classic shapes, modern moods",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
        tag: "CLASSIC CHARM"
    }

];

const BagsCategories = () => {

    const navigate = useNavigate();

    const handleCategoryClick = (slug) => {
        navigate(
            `/shop?mainCategory=bags&category=${slug}`
        );
    };

    return (
        <section className="accessories-categories">

            <div className="accessories-category-heading">

                <span>✧ CURATED WITH LOVE ✧</span>

                <h2>
                    Find Your Perfect
                    <span> Everyday Bag ♡</span>
                </h2>

                <p>
                    From everyday essentials to statement pieces,
                    find the bag that matches your vibe.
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

export default BagsCategories;
