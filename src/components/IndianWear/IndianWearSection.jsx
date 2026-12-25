
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

import "../../styles/ClothingSection.css";



const indianWearCategories = [

    {
        id: 1,
        name: "Punjabi Suits",
        description: "Pretty Patiala suits & Punjabi traditions",
        image: "https://cdn.sareeka.com/image/cache/data/lustrous-blue-embroidery-work-punjabi-suit-1000x1375.jpg",
        path: "/shop?mainCategory=indian-wear&category=punjabi-suits"
    },

    {
        id: 2,
        name: "Rajasthani Poshak",
        description: "Royal Rajasthani charm & traditional beauty",
        image: "https://i.pinimg.com/1200x/1f/80/9a/1f809ac6a2dc71cd2e452b3021e8a9cd.jpg",
        path: "/shop?mainCategory=indian-wear&category=rajasthani-poshak"
    },

    {
        id: 3,
        name: "Anarkali Suits",
        description: "Royal flares for special moments",
        image: "https://www.lashkaraa.com/cdn/shop/files/red-embroidered-silk-anarkali-7010037.jpg?v=1773720092&width=2048",
        path: "/shop?mainCategory=indian-wear&category=anarkali-suits"
    },

    {
        id: 4,
        name: "Sharara & Gharara",
        description: "Twirl into festive elegance",
        image: "https://i.etsystatic.com/25918555/r/il/e9e89f/6909039787/il_570xN.6909039787_sipy.jpg",
        path: "/shop?mainCategory=indian-wear&category=sharara-gharara"
    },

    {
        id: 5,
        name: "Lehengas & Ghagras",
        description: "Made for your magical celebrations",
        image: "https://www.karagiri.com/cdn/shop/files/TATHASTUANAARA-5402_5.jpg?v=1702991485",
        path: "/shop?mainCategory=indian-wear&category=lehengas-ghagras"
    },

    {
        id: 6,
        name: "Sarees",
        description: "Timeless drapes, endless grace",
        image: "https://i.pinimg.com/originals/dc/74/89/dc748933a23d3da302d9fd5f02dd89b5.jpg",
        path: "/shop?mainCategory=indian-wear&category=sarees"
    },

    {
        id: 7,
        name: "Ethnic Gowns",
        description: "Graceful traditional gowns for every occasion",
        image: "https://www.gulabojaipur.com/cdn/shop/products/Mallika-Yellow-Gown-Gulabo-Jaipur-2700.jpg?v=1756280690",
        path: "/shop?mainCategory=indian-wear&category=ethnic-gowns"
    },

    {
        id: 8,
        name: "Regional Indian Wear",
        description: "Celebrating India's beautiful traditions",
        image: "https://handmadeaholicmishka.in/cdn/shop/files/WhatsAppImage2024-07-01at11.44.55AM_1.jpg?v=1719818079",
        path: "/shop?mainCategory=indian-wear&category=regional-wear"
    }

];


const IndianWearSection = () => {

    return (

        <section className="clothing-section">

            {/* Heading */}

            <div className="clothing-section-heading">

                <div>

                    <span className="clothing-subheading">
                        ♡ ROOTED IN CULTURE, MADE FOR YOU
                    </span>

                    <h2>
                        The <span>Desi Edit</span>
                    </h2>

                    <p>
                        From timeless traditional outfits to
                        modern ethnic styles, celebrate the
                        beautiful fashion of India.
                    </p>

                </div>

                <Link
                    to="/shop?mainCategory=indian-wear"
                    className="clothing-view-all"
                >
                    VIEW ALL COLLECTIONS
                    <FaArrowRight />
                </Link>

            </div>


            {/* Category Cards */}

            <div className="clothing-grid">

                {indianWearCategories.map((category) => (

                    <Link
                        to={category.path}
                        className="clothing-card"
                        key={category.id}
                    >

                        <div className="clothing-card-image">

                            <img
                                src={category.image}
                                alt={category.name}
                                loading="lazy"
                            />

                            <div className="clothing-card-overlay">

                                <span>EXPLORE COLLECTION</span>

                                <FaArrowRight />

                            </div>

                        </div>


                        <div className="clothing-card-details">

                            <div>

                                <h3>{category.name}</h3>

                                <p>{category.description}</p>

                            </div>

                            <span className="clothing-card-icon">
                                ↗
                            </span>

                        </div>

                    </Link>

                ))}

            </div>

        </section>

    );

};

export default IndianWearSection;
