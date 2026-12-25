
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/HeelsCategories.css";

const categories = [
    {
        name: "Stilettos",
        slug: "stilettos",
        image: "https://img.joomcdn.net/1081cde908cbb97ee987c2c476abe9e736039912_original.jpeg"
    },
    {
        name: "Stiletto Pumps",
        slug: "stiletto-pumps",
        image: "https://www.mytheresa.com/image/332/376/100/d0/P01193534.jpg?image_c_version=2026-07-28T12%3A36%3A32.437Z"
    },
    {
        name: "Block Heels",
        slug: "block-heels",
        image: "https://nisolo.com/cdn/shop/files/WF-3500-BLK_Pair_Front.jpg?crop=center&height=1080&v=1739935241&width=1080"
    },
    {
        name: "Kitten Heels",
        slug: "kitten-heels",
        image: "https://stepinelegance.com/cdn/shop/files/MedellinBlackLeatherS26Top.jpg?v=1776615597&width=2400"
    },
    {
        name: "Platform Heels",
        slug: "platform-heels",
        image: "https://c4df418df9441c15f639-a7da4d86987d3a16fdc4f4f2814eb844.ssl.cf2.rackcdn.com/product-hugerect-3459121-437457-1728521599-db19342739bf54203b1b2bc9d7df836b.728521600_type_hugerect_nid_3459121_uid_437457_0"
    },
    {
        name: "Wedges",
        slug: "wedges",
        image: "https://cdn-5.stacees.co.uk/uploads/2022/12/29/2022122937124157265_S1084969.jpg"
    },
    {
        name: "Slingbacks",
        slug: "slingbacks",
        image: "https://www.jonak.fr/phototheque/jonak.fr/8750/large/01W008701C.1694504097.jpg"
    }
];

const HeelsCategories = () => {

    const navigate = useNavigate();
   const handleCategoryClick = (slug) => {
    navigate(
        `/shop?mainCategory=heels&category=${slug}`
    );
};

    return (
        <section className="heels-categories-section">

            <div className="heels-section-heading">
                <span>FIND YOUR PERFECT PAIR</span>

                <h2>
                    Made for Every <i>Step</i>
                </h2>

                <p>
                    From everyday elegance to unforgettable nights.
                </p>
            </div>

            <div className="heels-category-grid">

                {categories.map((item) => (

                    <div
                        className="heels-category-card"
                        key={item.slug}
                        onClick={() => handleCategoryClick(item.slug)}
                    >

                        <img
                            src={item.image}
                            alt={`${item.name} high heels`}
                        />

                        <div className="heels-category-content">

                            <h3>{item.name}</h3>

                            <span>EXPLORE →</span>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
};

export default HeelsCategories;
