
import React, { useState } from "react";
import {
    FaSlidersH,
    FaChevronDown,
    FaChevronUp,
    FaTimes
} from "react-icons/fa";

import "../../styles/ShopFilter.css";

const ShopFilter = () => {

    const [openSections, setOpenSections] = useState({
        price: true,
        size: true,
        brand: false
    });

    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedBrands, setSelectedBrands] = useState([]);

    const [price, setPrice] = useState(5000);

    const toggleSection = (section) => {
        setOpenSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const toggleSelection = (value, selected, setSelected) => {
        setSelected(prev =>
            prev.includes(value)
                ? prev.filter(item => item !== value)
                : [...prev, value]
        );
    };

    const clearFilters = () => {
        setSelectedSizes([]);
        setSelectedBrands([]);
        setPrice(5000);
    };

    return (
        <aside className="shop-filter">

            <div className="shop-filter-heading">

                <h3>
                    <FaSlidersH />
                    Filters
                </h3>

                <button onClick={clearFilters}>
                    Clear All
                </button>

            </div>

            {/* Price Filter */}

            <div className="filter-group">

                <button
                    className="filter-group-heading"
                    onClick={() => toggleSection("price")}
                >
                    Price Range
                    {openSections.price
                        ? <FaChevronUp />
                        : <FaChevronDown />
                    }
                </button>

                {openSections.price && (
                    <div className="filter-group-content">

                        <input
                            type="range"
                            min="0"
                            max="5000"
                            value={price}
                            onChange={(e) => setPrice(Number(e.target.value))}
                        />

                        <div className="filter-price-values">
                            <span>₹0</span>
                            <span>₹{price}</span>
                        </div>

                    </div>
                )}

            </div>

            {/* Size Filter */}

            <div className="filter-group">

                <button
                    className="filter-group-heading"
                    onClick={() => toggleSection("size")}
                >
                    Size
                    {openSections.size
                        ? <FaChevronUp />
                        : <FaChevronDown />
                    }
                </button>

                {openSections.size && (
                    <div className="filter-size-options">

                        {["XS", "S", "M", "L", "XL", "XXL"].map(size => (

                            <button
                                key={size}
                                className={
                                    selectedSizes.includes(size) ? "selected" : ""
                                }
                                onClick={() =>
                                    toggleSelection(size, selectedSizes, setSelectedSizes)
                                }
                            >
                                {size}
                            </button>

                        ))}

                    </div>
                )}

            </div>


            {/* Brand Filter */}

            <div className="filter-group">

                <button
                    className="filter-group-heading"
                    onClick={() => toggleSection("brand")}
                >
                    Brand
                    {openSections.brand
                        ? <FaChevronUp />
                        : <FaChevronDown />
                    }
                </button>

                {openSections.brand && (
                    <div className="filter-brand-options">

                        {["BlushCart", "Style Studio", "Fashion Edit"].map(brand => (

                            <label key={brand}>
                                <input
                                    type="checkbox"
                                    checked={selectedBrands.includes(brand)}
                                    onChange={() =>
                                        toggleSelection(
                                            brand,
                                            selectedBrands,
                                            setSelectedBrands
                                        )
                                    }
                                />

                                {brand}
                            </label>

                        ))}

                    </div>
                )}

            </div>

        </aside>
    );
};

export default ShopFilter;
