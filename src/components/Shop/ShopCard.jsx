
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../../utils/baseURL";
import ProductTrending from "./ProductTrending";
import ShopNewArrival from "./ShopNewArrival";

import {
    FaHeart,
    FaRegHeart,
    FaShoppingBag,
    FaArrowRight
} from "react-icons/fa";

import "../../styles/FeaturedProducts.css";

const ShopCard = () => {

    const [searchParams] = useSearchParams();

    const category = searchParams.get("category") || "";
    const mainCategory = searchParams.get("mainCategory") || "clothing";

    const [products, setProducts] = useState([]);
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        if (category === "trending" || category === "new-arrivals") return;

        const getProducts = async () => {

            try {

                const response = await axios.get(
                    category
                        ? `${BASE_URL}${mainCategory}/${category}`
                        : `${BASE_URL}${mainCategory}/all`
                );
                console.log("Clothing product");
                setProducts(response.data.data);

            } catch (error) {

                console.log("Product Error:", error);

            }

        };

        getProducts();

    }, [category, mainCategory]);


    const handleWishlist = (id) => {

        setWishlist((prev) =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );

    };


    return (

        <div className="featured-container">

            {products.map((product) => (

                <div className="featured-card" key={product._id}>

                    <div className="featured-image">

                        <img
                            src={product.images?.[0]}
                            alt={product.name}
                        />

                        {product.isFeatured && (
                            <span className="product-tag">
                                BESTSELLER
                            </span>
                        )}

                        <button
                            className={`wishlist-btn ${wishlist.includes(product._id) ? "active" : ""
                                }`}
                            onClick={() => handleWishlist(product._id)}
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
                            {product.subcategory}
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


            {/* Trending Pagination */}
            {category === "trending" && (
                <ProductTrending setProducts={setProducts} />
            )}

            {/* New Arrivals Pagination */}
            {category === "new-arrivals" && (
                <ShopNewArrival setProducts={setProducts} />
            )}
        </div>

    );

};

export default ShopCard;
