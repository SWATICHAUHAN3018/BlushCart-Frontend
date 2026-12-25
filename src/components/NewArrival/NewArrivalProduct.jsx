
import React, { useState, useEffect } from "react";
import axios from "axios";

import {
    FaHeart,
    FaShoppingBag
} from "react-icons/fa";

import { BASE_URL } from "../../utils/baseURL";
import "../../styles/TrendingProducts.css";

const NewArrival = () => {

    const [products, setProducts] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    // Pagination States
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);

    const limit = 10;

    // Fetch All New Arrival Products
    const fetchNewArrivalProducts = async () => {

        try {

            setLoading(true);

            const result = await axios.get(
                `${BASE_URL}allNewArrival`,
                {
                    params: {
                        page: currentPage,
                        limit: limit
                    }
                }
            );

            setProducts(result.data.data);

            setTotalPages(result.data.totalPages);

            setTotalProducts(result.data.totalProducts);

        } catch (error) {

            console.log("New Arrival Products Error:", error);

            setProducts([]);

        } finally {

            setLoading(false);

        }

    };

    // Wishlist
    const handleWishlist = (id) => {

        setWishlist(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );

    };

    // Previous Page
    const handlePrevious = () => {

        if (currentPage > 1) {
            setCurrentPage(prev => prev - 1);
        }

    };

    // Next Page
    const handleNext = () => {

        if (currentPage < totalPages) {
            setCurrentPage(prev => prev + 1);
        }

    };

    // Specific Page
    const handlePageChange = (page) => {

        setCurrentPage(page);

    };

    // Fetch Products Whenever Page Changes
    useEffect(() => {

        fetchNewArrivalProducts();

    }, [currentPage]);

    return (

        <section className="featured-section">

            {/* Products */}
            {loading ? (

                <p>Loading new arrivals...</p>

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
                                    NEW ARRIVAL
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

                    ))}

                </div>

            ) : (

                <p>No new arrival products available ♡</p>

            )}

            {/* Pagination */}
            {!loading && products.length > 0 && (

                <div className="trending-pagination">

                    <button
                        onClick={handlePrevious}
                        disabled={currentPage === 1}
                        className="pagination-arrow"
                    >
                        Previous
                    </button>

                    <div className="pagination-pages">

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map(page => (

                            <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={
                                    currentPage === page ? "active" : ""
                                }
                            >
                                {page}
                            </button>

                        ))}

                    </div>

                    <button
                        onClick={handleNext}
                        disabled={currentPage === totalPages}
                        className="pagination-arrow"
                    >
                        Next
                    </button>

                </div>

            )}

            {!loading && products.length > 0 && (

                <p className="pagination-info">

                    Showing {(currentPage - 1) * limit + 1}
                    {" - "}
                    {Math.min(currentPage * limit, totalProducts)}
                    {" of "}
                    {totalProducts} products

                </p>

            )}

        </section>

    );

};

export default NewArrival;
