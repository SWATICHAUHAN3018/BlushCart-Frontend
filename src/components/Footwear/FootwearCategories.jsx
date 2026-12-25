import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/HeelsCategories.css";

const categories = [
    {
        name: "Sneakers",
        slug: "sneakers",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
    },
    {
        name: "Flats",
        slug: "flats",
        image: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=800"
    },
    {
        name: "Sandals",
        slug: "sandals",
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800"
    },
    {
        name: "Ballerinas",
        slug: "ballerinas",
        image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800"
    },
    {
        name: "Boots",
        slug: "boots",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800"
    },
    {
        name: "Slides & Slippers",
        slug: "slides-slippers",
        image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800"
    },
    {
        name: "Mules & Loafers",
        slug: "mules-loafers",
        image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800"
    }
];

const FootwearCategories = () => {

    const navigate = useNavigate();

    const handleCategoryClick = (slug) => {
        navigate(
            `/shop?mainCategory=footwear&category=${slug}`
        );
    };

    return (
        <section className="heels-categories-section">

            <div className="heels-section-heading">
                <span>FIND YOUR PERFECT PAIR</span>

                <h2>
                    Every Step, Every <i>Style</i>
                </h2>

                <p>
                    From everyday comfort to glamorous party nights.
                </p>
            </div>

            <div className="heels-category-grid">

                {categories.map((item) => (

                    <div
                        className="heels-category-card"
                        key={item.slug}
                        onClick={() => handleCategoryClick(item.slug)}
                    >

                        <img
                            src={item.image}
                            alt={`${item.name} footwear`}
                        />

                        <div className="heels-category-content">

                            <h3>{item.name}</h3>

                            <span>EXPLORE →</span>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
};

export default FootwearCategories;