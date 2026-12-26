
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaHeart, FaArrowRight, FaShoppingBag } from "react-icons/fa";
import { BASE_URL } from "../utils/baseURL";
import "../styles/FeaturedProducts.css";
import "../styles/NewArrivals.css";
import { useNavigate } from "react-router-dom";

const NewArrivals = () => {
   const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [wishlist, setWishlist] = useState([]);

    const fetchLatestProducts = async () => {
        try {
            const result = await axios.get(`${BASE_URL}newArrival`);

            console.log("Showing latest 4 products");
            setProducts(result.data.data);

        } catch (error) {
            console.log("Latest Products Error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Handle Wishlist
    const handleWishlist = (id) => {

        if (wishlist.includes(id)) {
            setWishlist(wishlist.filter(item => item !== id));
        } else {
            setWishlist([...wishlist, id]);
        }

    };

    useEffect(() => {
        fetchLatestProducts();
    }, []);

    return (
        <section className="featured-section new-arrivals-section">

            <div className="featured-heading">
                <div>

                    <span className="featured-subtitle">
                        JUST LANDED AT BLUSHCART ♡
                    </span>

                    <h2>
                        Just <span>Dropped</span> ✨
                    </h2>

                    <p>
                        Fresh finds, newest styles and little things
                        you'll instantly fall in love with.
                    </p>

                </div>

                <button className="view-all-btn"
                 onClick={() => navigate("/new-arrivals")}
                >
                    View All <FaArrowRight />
                </button>

            </div>

            <div className="featured-container">

                {loading ? (

                    <p>Loading new arrivals...</p>

                ) : products.length > 0 ? (

                    products.map((product) => (

                        <div className="featured-card" key={product._id}>

                            <div className="featured-image">

                                <img
                                    src={product.images?.[0]}
                                    alt={product.name}
                                />

                                <span className="product-tag new-tag">
                                    JUST IN ♡
                                </span>

                                <button
                                    className={`wishlist-btn ${
                                        wishlist.includes(product._id) ? "active" : ""
                                    }`}
                                    onClick={() => handleWishlist(product._id)}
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

                                    {product.discountPrice > 0 && (
                                        <span className="original-price">
                                            ₹{product.price}
                                        </span>
                                    )}

                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <p>No new arrivals available ♡</p>

                )}

            </div>

        </section>
    );
};

export default NewArrivals;
