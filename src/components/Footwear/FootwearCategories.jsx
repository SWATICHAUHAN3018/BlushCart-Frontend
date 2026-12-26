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
        image: "https://m.media-amazon.com/images/I/71ZvHMB4bEL._AC_UY1000_.jpg"
    },
    {
        name: "Sandals",
        slug: "sandals",
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800"
    },
    {
        name: "Ballerinas",
        slug: "ballerinas",
        image: "https://i.pinimg.com/736x/a1/be/c5/a1bec5f0e93b765815d2218442f7bf33.jpg"
    },
    {
        name: "Boots",
        slug: "boots",
        image: "https://i.pinimg.com/1200x/2d/28/5d/2d285d904c3965510a53cc6f1699a5f0.jpg"
    },
    {
        name: "Slides & Slippers",
        slug: "slides-slippers",
        image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800"
    },
    {
        name: "Mules & Loafers",
        slug: "mules-loafers",
        image: "https://i.pinimg.com/1200x/c4/97/7f/c4977f23f47932b86b02c10dd5f73123.jpg"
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