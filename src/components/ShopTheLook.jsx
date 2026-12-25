
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import "../styles/ShopTheLook.css";
import { useNavigate } from "react-router-dom";

const looks = [
    {
        id: 1,
        title: "The Indian Edit",
        subtitle: "Timeless elegance, forever.",
        image: "https://i.pinimg.com/736x/01/ce/8e/01ce8e3906ca5f60269a3b59d69a0885.jpg",
         path: "/shop?mainCategory=indian-wear"
    },
    {
        id: 2,
        title: "The Western Edit",
        subtitle: "Modern looks, endless confidence.",
        image: "https://i.pinimg.com/736x/78/07/30/780730e3b42c87d617766d660bcd74b2.jpg",
          path: "/shop?mainCategory=western-wear"
    },
    {
        id: 3,
        title: "The Everyday Edit",
        subtitle: "Effortless style, every day.",
        image: "https://i.pinimg.com/736x/df/31/78/df317849343f0b3221251e06321588e4.jpg",
          path: "/shop?mainCategory=clothing"
    }
];

const ShopTheLook = () => {
       const navigate = useNavigate();

    return (
        <section className="shop-look-section">

            <div className="shop-look-heading">

                <span>INSPIRED BY YOU ♡</span>

                <h2>
                    Find Your <span>Style Story</span>
                </h2>

                <p>
                    A little inspiration for your next favourite look.
                </p>

            </div>

            <div className="shop-look-container">

                {looks.map((look) => (

                    <div className="look-card" key={look.id}>

                        <img
                            src={look.image}
                            alt={look.title}
                        />

                        <div className="look-overlay">

                            <div>
                                <span>DISCOVER YOUR VIBE</span>

                                <h3>{look.title}</h3>

                                <p>{look.subtitle}</p>

                                <button className="look-btn"
                                 onClick={() => navigate(look.path)}
                                 >
                                    Explore Look <FaArrowRight />
                                </button>
                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
};

export default ShopTheLook;
