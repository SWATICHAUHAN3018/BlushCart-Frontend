
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
    FaHeart,
    FaArrowRight,
    FaShoppingBag
} from "react-icons/fa";

import { BASE_URL } from "../utils/baseURL";
import "../styles/FeaturedProducts.css";

const FeaturedProducts = () => {

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [wishlist, setWishlist] = useState([]);

    // Get 4 Trending Products
    const fetchTrendingProducts = async () => {

        try {

            const result = await axios.get(
                `${BASE_URL}trending?page=1&limit=4`
            );

            console.log("Trending Products:", result.data.data);

            setProducts(result.data.data);

        } catch (error) {

            console.log("Trending Products Error:", error);

        } finally {

            setLoading(false);

        }
    };

    // Handle Wishlist
    const handleWishlist = (id) => {

        setWishlist(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );

    };

    useEffect(() => {
        fetchTrendingProducts();
    }, []);

    return (

        <section className="featured-section">

            {/* Heading */}
            <div className="featured-heading">

                <div>

                    <span className="featured-subtitle">
                        MADE FOR YOUR STYLE ♡
                    </span>

                    <h2>
                        Trending <span>Now</span> ✨
                    </h2>

                    <p>
                        The pieces everyone's crushing on.
                    </p>

                </div>

                {/* View All */}
                <button
                    className="view-all-btn"
                    onClick={() => navigate("/trending")}
                >
                    View All <FaArrowRight />
                </button>

            </div>


            {/* Products */}
            <div className="featured-container">

                {loading ? (

                    <p>Loading trending products...</p>

                ) : products.length > 0 ? (

                    products.map((product) => (

                        <div
                            className="featured-card"
                            key={product._id}
                        >

                            <div className="featured-image">

                                <img
                                    src={product.images?.[0]}
                                    alt={product.name}
                                />

                                <span className="product-tag">
                                    TRENDING
                                </span>

                                <button
                                    className={`wishlist-btn ${
                                        wishlist.includes(product._id)
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleWishlist(product._id)
                                    }
                                >
                                    <FaHeart />
                                </button>

                                <button className="quick-add-btn">
                                    <FaShoppingBag />
                                    Add to Bag
                                </button>

                            </div>


                            <div className="featured-details">

                                <span className="product-category">
                                    {product.category}
                                </span>

                                <h3>{product.name}</h3>

                                <div className="product-pricing">

                                    <span className="discount-price">
                                        ₹{product.discountPrice || product.price}
                                    </span>

                                    {product.discountPrice && (
                                        <span className="original-price">
                                            ₹{product.price}
                                        </span>
                                    )}

                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <p>No trending products available ♡</p>

                )}

            </div>

        </section>

    );

};

export default FeaturedProducts;
