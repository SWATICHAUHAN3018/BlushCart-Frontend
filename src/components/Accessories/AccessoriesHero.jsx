
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import "../../styles/AccessoriesHero.css";

const slides = [
    {
        eyebrow: "THE JEWELLERY EDIT",
        title: "A Little",
        highlight: "Extra Sparkle.",
        description: "Because every little detail deserves to shine. Find your everyday statement pieces.",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900",
        floatingImage: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
        label: "SHINE YOUR WAY",
        category: "jewellery"
    },
    {
        eyebrow: "THE SUNGLASS EDIT",
        title: "See The World",
        highlight: "In Style.",
        description: "A little mystery, a lot of confidence. Find frames that define your vibe.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
        floatingImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
        label: "OWN YOUR LOOK",
        category: "sunglasses"
    },
    {
        eyebrow: "THE WATCH EDIT",
        title: "Time To",
        highlight: "Be Iconic.",
        description: "Timeless pieces for your everyday moments. Elegance is always in season.",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900",
        floatingImage: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400",
        label: "TIMELESS BEAUTY",
        category: "watches"
    },
  
{
    eyebrow: "THE CUTE THINGS CLUB",
    title: "Little Things,",
    highlight: "Big Vibes.",
    description: "Pretty bows, dreamy clips and playful little details. Your everyday look deserves a little extra love.",
image: "https://media.hairtical.com/2026/03/hair-accessories-scrunchies-ribbons-clips-69b38f389947b.webp",
floatingImage: "https://tristarboutique.com/cdn/shop/files/88fae191-de5c-48fe-af1c-99fe785f63aa.jpg?v=1689992246&width=1445",
    label: "MADE TO BE CUTE ♡",
    category: "hair-accessories"
}

];

const AccessoriesHero = () => {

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
                    onClick={() =>
                        navigate(
                            `/shop?mainCategory=accessories&category=${currentSlide.category}`
                        )
                    }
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
                        alt="Accessories collection"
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

export default AccessoriesHero;
