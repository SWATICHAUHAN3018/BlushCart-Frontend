
import React, { useState, useEffect } from "react";
import { FaArrowRight, FaRegHeart } from "react-icons/fa6";
import "../styles/HeroSection.css";

const slides = [
    {
        image: "https://i.pinimg.com/1200x/82/65/c1/8265c1f7ea74fccca054c7272aa35851.jpg",
        tag: "NEW COLLECTION 2026",
        title: "Elegance is always",
        highlight: "in fashion.",
        description: "Discover your style with beautiful outfits made for every moment."
    },
    {
        image: "/src/assets/image10.jpg",
        tag: "THE STYLE EDIT",
        title: "Dress like you",
        highlight: "mean it.",
        description: "Explore timeless fashion pieces that make every look special."
    },
    {
        image: "/src/assets/image2.jpg",
        tag: "BEAUTY MEETS STYLE",
        title: "A little more",
        highlight: "glamour.",
        description: "From everyday essentials to statement accessories, find your vibe."
    },

    // Traditional Indian Collection
    {
        image: "/src/assets/image5.jpg",
        tag: "THE ETHNIC EDIT",
        title: "Desi vibes",
        highlight: "forever.",
        description: "Celebrate every moment with beautiful traditional outfits."
    },

    // Korean Beauty Collection
    {
        image: "/src/assets/image6.jpg",
        tag: "HELLO, K-BEAUTY",
        title: "Glow like",
        highlight: "a Korean girl.",
        description: "Discover your favourite Korean skincare and beauty essentials."
    },

    // Cute Accessories Collection
    {
        image: "https://images.openai.com/static-rsc-4/B-lB7plHMJ4yGOrH1CPo7K7FmLGOnXAqsduM6J7uWFvdxRenKIlgXR7LQeFQvZSE8IB9mHWOxl-QSwG8_MjGGEvgKsKhtRgQWVQ0y5436dgegUcC4Lrll-UtA4c8TEIvGZ4d-mmc9NyP_Qh81UVrGcRVTgwJH-u-Jl6E2jewJfDYeQ4UiARIR5rp3rY7PfoG?purpose=fullsize",
        tag: "CUTE LITTLE THINGS",
        title: "A bow, a clip",
        highlight: "and a little magic.",
        description: "Add a little cuteness to your everyday look with pretty accessories."
    },

    // Makeup Collection
    {
        image: "https://images.openai.com/static-rsc-4/DxiRGyFQi6ocYhYuhsHCOcbjY7HX_-u6cK_HoX_9lwkDF3147TttmE4kbqerR1XSIB8GDTd9bAVRv07tnwMwVCQx2-RJ0kg3ldAo67bmhZXipmg0PCSIwA2DwFNf3rvbAucYNLSDpV7iHDThNGIwmC_5UqUU_4Kx38xDuMQqbE6Gi2TP1rgY5NiRYZf_CyjR?purpose=fullsize",
        tag: "YOUR BEAUTY FAVOURITES",
        title: "Pretty lips",
        highlight: "pretty you.",
        description: "Find your perfect lipstick, blush and everyday makeup essentials."
    }
];

const HeroSection = () => {

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="hero-section">

            {/* Background Images */}
            <div className="hero-slider">

                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${
                            currentSlide === index ? "active" : ""
                        }`}
                    >
                        <img src={slide.image} alt={slide.tag} />
                    </div>
                ))}

            </div>

            {/* Overlay */}
            <div className="hero-overlay"></div>

            {/* Hero Content */}
            <div className="hero-content">

                <span className="hero-tag">
                    {slides[currentSlide].tag}
                    <FaRegHeart />
                </span>

                <h1>
                    {slides[currentSlide].title}
                    <br />
                    <span>{slides[currentSlide].highlight}</span>
                </h1>

                <p>
                    {slides[currentSlide].description}
                </p>

                <a href="/shop" className="hero-btn">
                    Explore Collection
                    <FaArrowRight />
                </a>

            </div>

            {/* Slide Indicators */}
            <div className="hero-dots">

                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={currentSlide === index ? "active" : ""}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}

            </div>

            {/* Slide Counter */}
            <div className="hero-counter">
                {String(currentSlide + 1).padStart(2, "0")}
                <span> / {String(slides.length).padStart(2, "0")}</span>
            </div>

        </section>
    );
};

export default HeroSection;
