
import React from "react";
import { useSearchParams } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "../../styles/ShopCategories.css";

const ProductCategories = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    // Get selected department and category from URL
    const selectedDepartment = searchParams.get("mainCategory") || "clothing";
    const selectedCategory = searchParams.get("category") || "all";

    // Clothing categories
    const clothingCategories = [
        "All Collections",
        "Daily Wear",
        "Office Wear",
        "Activewear",
        "Party Wear",
        "Nightwear",
        "Casual Wear",
        "Winter Wear",
        "Travel Wear",
        "Trending",
        "New Arrivals"
    ];

    // Beauty categories
    const beautyCategories = [
        "All Collections",
        "Skincare",
        "Makeup",
        "Hair Care",
        "Lip Care",
        "Body Care",
        "Fragrance",
        "Trending",
        "New Arrivals"
    ];

    // Accessories categories
    const accessoriesCategories = [
        "All Collections",
        "Jewellery",
        "Sunglasses",
        "Watches",
        "Hair Accessories",
        "Belts",
        "Charms",
        "Caps & Hats",
        "Cute Essentials",
        "Trending",
        "New Arrivals"
    ];

    // Heels categories
    const heelsCategories = [
        "All Collections",
        "Stilettos",
        "Stiletto Pumps",
        "Block Heels",
        "Kitten Heels",
        "Platform Heels",
        "Wedges",
        "Slingbacks",
        "Trending",
        "New Arrivals"
    ];

    // Indian Wear categories
    const indianWearCategories = [
        "All Collections",
        "Punjabi Suits",
        "Rajasthani Poshak",
        "Anarkali Suits",
        "Sharara & Gharara",
        "Lehengas & Ghagras",
        "Sarees",
        "Ethnic Gowns",
        "Regional Indian Wear",
        "Trending",
        "New Arrivals"
    ];

    // Western Wear categories
    const westernWearCategories = [
        "All Collections",
        "Bodycon Dresses",
        "Mini Dresses",
        "A-Line Dresses",
        "Off-Shoulder Dresses",
        "Slip & Satin Dresses",
        "Party & Evening Dresses",
        "Trending",
        "New Arrivals"
    ];


    // Bags categories
    const bagsCategories = [
        "All Collections",
        "Tote Bags",
        "Shoulder Bags",
        "Sling Bags",
        "Clutch Bags",
        "Handbags",
        "Crossbody Bags",
        "Mini Bags",
        "Satchel Bags",
        "Trending",
        "New Arrivals"
    ];

    // Footwear categories
    const footwearCategories = [
        "All Collections",
        "Sneakers",
        "Flats",
        "Sandals",
        "Ballerinas",
        "Boots",
        "Slides & Slippers",
        "Mules & Loafers",
        "Trending",
        "New Arrivals"
    ];

    // Show categories according to selected department
    const categories =
        selectedDepartment === "beauty"
            ? beautyCategories
            : selectedDepartment === "accessories"
                ? accessoriesCategories
                : selectedDepartment === "heels"
                    ? heelsCategories
                    : selectedDepartment === "indian-wear"
                        ? indianWearCategories
                        : selectedDepartment === "western-wear"
                            ? westernWearCategories
                            : selectedDepartment === "bags"
                                ? bagsCategories
                                : selectedDepartment === "footwear"
                                    ? footwearCategories
                                    : clothingCategories;


    const getCategorySlug = (category) => {

        const slugMap = {
            "Hair Care": "haircare",
            "All Collections": ""
        };

        return slugMap[category] ??
            category.toLowerCase().replaceAll(" ", "-");
    };

    // Handle category selection
    const handleCategoryClick = (name) => {

        const updatedParams = new URLSearchParams(searchParams);

        const slug = getCategorySlug(name);

        if (!slug) {
            updatedParams.delete("category");
        } else {
            updatedParams.set("category", slug);
        }

        setSearchParams(updatedParams);
    };


    return (

        <section className="shop-categories">

            <div className="shop-categories-heading">

                <div>

                    <span>
                        {selectedDepartment === "beauty"
                            ? "♡ YOUR BEAUTY DESTINATION"
                            : selectedDepartment === "accessories"
                                ? "♡ YOUR ACCESSORIES DESTINATION"
                                : selectedDepartment === "heels"
                                    ? "♡ YOUR HEELS DESTINATION"
                                    : selectedDepartment === "indian-wear"
                                        ? "♡ YOUR ETHNIC FASHION DESTINATION"
                                        : selectedDepartment === "western-wear"
                                            ? "♡ YOUR WESTERN FASHION DESTINATION"
                                            : selectedDepartment === "bags"
                                                ? "♡ YOUR BAGS DESTINATION"
                                                : selectedDepartment === "footwear"
                                                    ? "♡ YOUR FOOTWEAR DESTINATION"
                                                    : "♡ YOUR FASHION DESTINATION"}
                    </span>

                    <h2>
                        {selectedDepartment === "beauty"
                            ? "Explore Beauty Essentials"
                            : selectedDepartment === "accessories"
                                ? "Explore Accessories"
                                : selectedDepartment === "heels"
                                    ? "Explore Heels"
                                    : selectedDepartment === "indian-wear"
                                        ? "Explore Indian Wear"
                                        : selectedDepartment === "western-wear"
                                            ? "Explore Western Wear"
                                            : selectedDepartment === "bags"
                                                ? "Explore Bags"
                                                : selectedDepartment === "footwear"
                                                    ? "Explore Footwear"
                                                    : "Explore Clothing"}
                    </h2>

                </div>

                <p>
                    {selectedDepartment === "beauty"
                        ? "Everything you need to feel beautiful every day ♡"
                        : selectedDepartment === "accessories"
                            ? "Little details, big style moments ♡"
                            : selectedDepartment === "heels"
                                ? "Step into style and confidence ♡"
                                : selectedDepartment === "indian-wear"
                                    ? "Celebrate India's timeless traditions and beautiful ethnic styles ♡"
                                    : selectedDepartment === "western-wear"
                                        ? "Find your perfect dress for every mood and moment ♡"
                                        : selectedDepartment === "bags"
                                            ? "Find your perfect everyday and statement bags ♡"
                                            : selectedDepartment === "footwear"
                                                ? "Step into comfort, confidence and everyday style ♡"
                                                : "Dress pretty, feel pretty ♡"}
                </p>

            </div>


            {/* Display category buttons */}
            <div className="shop-category-list">

                {categories.map((category, index) => {

                    const slug = getCategorySlug(category);

                    return (

                        <button
                            key={index}
                            className={`shop-category-btn ${(selectedCategory === slug || (!slug && selectedCategory === "all"))
                                ? "active"
                                : ""
                                }`}
                            onClick={() => handleCategoryClick(category)}
                        >

                            {category}

                            <FaArrowRight />

                        </button>

                    );

                })}

            </div>

        </section>

    );

};

export default ProductCategories;
