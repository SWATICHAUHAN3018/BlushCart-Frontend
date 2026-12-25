
import React from "react";
import { useSearchParams } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "../../styles/ShopCategories.css";

const departments = [
    { id: 1, name: "All Collections", slug: "" },
    { id: 2, name: "Clothing", slug: "clothing" },
    { id: 3, name: "Beauty", slug: "beauty" },
    { id: 4, name: "Footwear", slug: "footwear" },
    { id: 5, name: "Heels", slug: "heels" },
    { id: 6, name: "Accessories", slug: "accessories" },
    { id: 7, name: "Indian Wear", slug: "indian-wear" },
    { id: 8, name: "Western Wear", slug: "western-wear" },
    { id: 9, name: "Bags", slug: "bags" }
];

const ShopCategories = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const selectedDepartment = searchParams.get("mainCategory") || "";

    const handleDepartmentClick = (slug) => {

        const updatedParams = new URLSearchParams();

        if (slug) {
            updatedParams.set("mainCategory", slug);
        }

        setSearchParams(updatedParams);
    };

    return (
        <section className="shop-categories">

            <div className="shop-categories-heading">

                <div>
                    <span>♡ FIND YOUR FAVOURITE</span>
                    <h2>Explore Collections</h2>
                </div>

                <p>Little styles, endless possibilities ♡</p>

            </div>

            <div className="shop-category-list">

                {departments.map((department) => (

                    <button
                        key={department.id}
                        className={`shop-category-btn ${selectedDepartment === department.slug
                                ? "active"
                                : ""
                            }`}
                        onClick={() =>
                            handleDepartmentClick(department.slug)
                        }
                    >
                        {department.name}
                        <FaArrowRight />
                    </button>

                ))}

            </div>

        </section>
    );
};

export default ShopCategories;
