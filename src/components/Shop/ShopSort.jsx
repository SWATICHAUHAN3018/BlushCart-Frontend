
import React, { useState } from "react";
import { FaSortAmountDown } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa";
import "../../styles/ShopSort.css";

const ShopSort = () => {

    const [sortBy, setSortBy] = useState("featured");

    const sortOptions = [
        { value: "featured", label: "Featured" },
        { value: "newest", label: "Newest Arrivals" },
        { value: "popular", label: "Popularity" },
        { value: "price-low", label: "Price: Low to High" },
        { value: "price-high", label: "Price: High to Low" }
    ];

    return (
        <section className="shop-container ">
            <div className="shop-sort">

                <div className="shop-sort-info">
                    <h3>Find Your Style ♡</h3>
                    <p>Discover pieces you'll love.</p>
                </div>

                <div className="shop-sort-control">

                    <label htmlFor="shop-sort-select">
                        <FaSortAmountDown />
                        Sort By
                    </label>

                    <div className="shop-sort-select-wrapper">

                        <select
                            id="shop-sort-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            {sortOptions.map(option => (
                                <option
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </option>
                            ))}
                        </select>

                        <FaChevronDown className="shop-sort-arrow" />

                    </div>

                </div>

            </div>
        </section>
    );
};



export default ShopSort;
