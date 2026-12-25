
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import "../../styles/AccessoriesHero.css";

const slides = [

    {
        eyebrow: "THE LUXURY BAG EDIT",
        title: "Carry Your",
        highlight: "Luxury.",
        description: "Iconic designs, timeless elegance. Discover your dream bags from the world of luxury fashion.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
        floatingImage: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400",
        label: "LUXURY IN EVERY DETAIL",
        category: "luxury-bags"
    },

    {
        eyebrow: "THE EVERYDAY BAG EDIT",
        title: "Your Style,",
        highlight: "Your Bag.",
        description: "From everyday essentials to effortless chic. Find the perfect bag for every little moment.",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900",
        floatingImage: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400",
        label: "EVERYDAY ELEGANCE",
        category: "everyday-bags"
    },

    {
        eyebrow: "THE DESIGNER BAG EDIT",
        title: "Make Every",
        highlight: "Look Iconic.",
        description: "Statement pieces inspired by Gucci, Dior, Louis Vuitton and more. Luxury that speaks for itself.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",
        floatingImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
        label: "ICONIC BRAND LOVE",
        category: "designer-bags"
    },

    {
        eyebrow: "THE MINI BAG EDIT",
        title: "Small Bag,",
        highlight: "Big Energy.",
        description: "Little bags, endless compliments. Find your favourite mini bags and cute sling styles.",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=900",
        floatingImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
        label: "LITTLE BAGS BIG VIBES",
        category: "mini-bags"
    }

];

const BagsHero = () => {

    const navigate = useNavigate();

    const [activeSlide, setActiveSlide] = useState(0);
    const [direction, setDirection] = useState("next");

    const currentSlide = slides[activeSlide];

    const nextSlide = () => {
        setDirection("next");
        setActiveSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setDirection("prev");
        setActiveSlide((prev) =>
            (prev - 1 + slides.length) % slides.length
        );
    };

    // Auto slide
    useEffect(() => {

        const timer = setInterval(() => {
            setDirection("next");

            setActiveSlide((prev) =>
                (prev + 1) % slides.length
            );

        }, 4000);

        return () => clearInterval(timer);

    }, []);

    // Swipe support
    let touchStart = 0;

    const handleTouchStart = (e) => {
        touchStart = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {

        const touchEnd = e.changedTouches[0].clientX;
        const difference = touchStart - touchEnd;

        if (Math.abs(difference) > 50) {
            difference > 0 ? nextSlide() : prevSlide();
        }
    };

    return (

        <section
            className="accessories-hero"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >

            {/* LEFT CONTENT */}

            <div
                className={`accessories-hero-content slide-${direction}`}
                key={`content-${activeSlide}`}
            >

                <span className="accessories-eyebrow">
                    ✧ {currentSlide.eyebrow} ✧
                </span>

                <h1>
                    {currentSlide.title}
                    <span>{currentSlide.highlight}</span>
                </h1>

                <p>
                    {currentSlide.description}
                </p>

                <button
                    onClick={() => navigate(`/shop?mainCategory=bags`)}
                >
                    Explore Collection
                    <span>↗</span>
                </button>

                <div className="accessories-hero-bottom">

                    <span>{currentSlide.label} ♡</span>

                    <span>
                        {String(activeSlide + 1).padStart(2, "0")}
                        {" — "}
                        04
                    </span>

                </div>

            </div>

            {/* RIGHT IMAGE AREA */}

            <div className="accessories-hero-visual">

                <div className="accessories-circle"></div>

                <div
                    className={`accessories-main-image slide-${direction}`}
                    key={`main-${activeSlide}`}
                >

                    <img
                        src={currentSlide.image}
                        alt={currentSlide.eyebrow}
                    />

                    <div className="accessories-image-label">
                        BLUSHCART ♡
                    </div>

                </div>

                {/* FLOATING IMAGE */}

                <div
                    className="accessories-floating-image"
                    key={`floating-${activeSlide}`}
                >

                    <img
                        src={currentSlide.floatingImage}
                        alt="Luxury bags collection"
                    />

                    <span>JUST YOUR VIBE ✧</span>

                </div>

                {/* DECORATIONS */}

                <span className="accessories-star star-one">✳</span>
                <span className="accessories-star star-two">✧</span>
                <span className="accessories-star star-three">♡</span>

                {/* SLIDER CONTROLS */}

                <div className="accessories-slider-controls">

                    <button
                        onClick={prevSlide}
                        aria-label="Previous slide"
                    >
                        <FaArrowLeft />
                    </button>

                    <button
                        onClick={nextSlide}
                        aria-label="Next slide"
                    >
                        <FaArrowRight />
                    </button>

                </div>

            </div>

        </section>

    );
};

export default BagsHero;
