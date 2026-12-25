
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
    FaHeart,
    FaRegHeart,
    FaShoppingBag,
    FaArrowRight
} from "react-icons/fa";

import { BASE_URL } from "../../utils/baseURL";

import "../../styles/FeaturedProducts.css";

const TrendingIndianWear = () => {

    const [products, setProducts] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Get 4 Trending Indian Wear Products
    const fetchTrendingIndianWear = async () => {

        try {

            setLoading(true);

            const result = await axios.get(
               `${BASE_URL}trending/Indian%20Wear`, //%20 url-safe format in Indian wear encoded space 
                {
                    params: {
                        page: 1,
                        limit: 4
                    }
                }
            );

            setProducts(result.data.data || []);

        } catch (error) {

            console.log("Trending Indian Wear Error:", error);

            setProducts([]);

        } finally {

            setLoading(false);

        }

    };

    // Wishlist
    const handleWishlist = (id) => {

        setWishlist((prev) =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );

    };

    // Explore All Styles
    const handleViewAll = () => {

        navigate("/shop?mainCategory=indian-wear&category=trending");

    };

    useEffect(() => {

        fetchTrendingIndianWear();

    }, []);

    return (

        <section className="featured-section">

            <div className="featured-heading">

                <div>

                    <span className="featured-subtitle">
                        ♡ THE ETHNIC EDIT ♡
                    </span>

                    <h2>
                        Trending <span>Indian Wear</span> ✨
                    </h2>

                    <p>
                        Beautiful ethnic styles, timeless elegance and desi vibes.
                    </p>

                </div>

                <button
                    className="view-all-btn"
                    onClick={handleViewAll}
                >
                    Explore All Styles <FaArrowRight />
                </button>

            </div>

            {loading ? (

                <p>Loading trending Indian wear...</p>

            ) : products.length > 0 ? (

                <div className="featured-container">

                    {products.map((product) => (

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

                                    {wishlist.includes(product._id)
                                        ? <FaHeart />
                                        : <FaRegHeart />
                                    }

                                </button>

                                <button className="quick-add-btn">
                                    <FaShoppingBag />
                                    Add to Bag
                                </button>

                            </div>

                            <div className="featured-details">

                                <span className="product-category">
                                    {product.subcategory || product.category}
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

                    ))}

                </div>

            ) : (

                <p>No trending Indian Wear products available ♡</p>

            )}

        </section>

    );

};

export default TrendingIndianWear;
