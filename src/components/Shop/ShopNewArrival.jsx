import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

import { BASE_URL } from "../../utils/baseURL";

import "../../styles/TrendingProducts.css";

const ShopNewArrival = ({ setProducts }) => {

    const [searchParams] = useSearchParams();

    const mainCategory = searchParams.get("mainCategory") || "clothing";

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);

    const limit = 10;

    // Get New Arrival Products API
    useEffect(() => {

        const getNewArrivalProducts = async () => {

            try {

                const categoryMap = {
                    "indian-wear": "Indian Wear",
                    "western-wear": "Western Wear",
                    "clothing": "Clothing",
                    "beauty": "Beauty",
                    "footwear": "Footwear",
                    "heels": "Heels",
                    "accessories": "Accessories"
                };

                const formattedCategory =
                    categoryMap[mainCategory] ||
                    mainCategory.charAt(0).toUpperCase() +
                    mainCategory.slice(1);

                const response = await axios.get(
                    `${BASE_URL}new-arrivals/${encodeURIComponent(formattedCategory)}`,
                    {
                        params: {
                            page: currentPage,
                            limit: limit
                        }
                    }
                );

                setProducts(response.data.data || []);

                setTotalPages(response.data.totalPages);
                setTotalProducts(response.data.totalProducts);

            } catch (error) {

                console.log("New Arrival Error:", error);

            }

        };

        getNewArrivalProducts();

    }, [mainCategory, currentPage, setProducts]);


    return (

        <div className="trending-pagination-wrapper">

            <div className="trending-pagination">

                <button
                    onClick={() => setCurrentPage(currentPage - 1)}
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
                            onClick={() => setCurrentPage(page)}
                            className={currentPage === page ? "active" : ""}
                        >
                            {page}
                        </button>

                    ))}

                </div>

                <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="pagination-arrow"
                >
                    Next
                </button>

            </div>

            {totalProducts > 0 && (

                <p className="pagination-info">

                    Showing {(currentPage - 1) * limit + 1}
                    {" - "}
                    {Math.min(currentPage * limit, totalProducts)}
                    {" of "}
                    {totalProducts} products

                </p>

            )}

        </div>

    );

};

export default ShopNewArrival;