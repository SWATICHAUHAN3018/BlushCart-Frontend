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

const TrendingWesternWear = () => {

    const [products, setProducts] = useState([]);

    const [wishlist, setWishlist] = useState([]);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    // Get 4 Trending Western Wear Products
    const fetchTrendingWesternWear = async () => {

        try {

            setLoading(true);

            const result = await axios.get(
                `${BASE_URL}trending/Western Wear`,
                {
                    params: {
                        page: 1,
                        limit: 4
                    }
                }
            );

            setProducts(result.data.data || []);

        } catch (error) {

            console.log("Trending Western Wear Error:", error);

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


    // Explore All Western Wear
    const handleViewAll = () => {

        navigate("/shop?mainCategory=western-wear&category=trending");

    };


    useEffect(() => {

        fetchTrendingWesternWear();

    }, []);


    return (

        <section className="featured-section">

            <div className="featured-heading">

                <div>

                    <span className="featured-subtitle">
                        ♡ YOUR WESTERN STYLE EDIT ♡
                    </span>

                    <h2>
                        Trending <span>Western Dresses</span> ✨
                    </h2>

                    <p>
                        Chic styles made for every statement moment.
                    </p>

                </div>

                <button
                    className="view-all-btn"
                    onClick={handleViewAll}
                >
                    Explore All Western Wear <FaArrowRight />
                </button>

            </div>


            {loading ? (

                <p>Loading trending western wear...</p>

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

                <p>No trending western wear products available ♡</p>

            )}

        </section>

    );

};

export default TrendingWesternWear;
