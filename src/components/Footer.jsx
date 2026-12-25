
import React from "react";
import {
    FaInstagram,
    FaFacebookF,
    FaPinterestP,
    FaYoutube
} from "react-icons/fa";

import {
    FaHeart,
    FaArrowRight,
    FaEnvelope,
    FaPhone,
    FaLocationDot
} from "react-icons/fa6";

import { Link } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {

    return (
        <footer className="footer">

            <div className="footer-main">

                {/* Brand */}
                <div className="footer-brand">

                    <Link to="/" className="footer-logo">
                        BlushCart <span>♡</span>
                    </Link>

                    <p className="footer-tagline">
                        Shop pretty, live pretty ♡
                    </p>

                    <p className="footer-description">
                        Discover your style with our dreamy collection
                        of fashion, beauty and little things that make
                        every day special.
                    </p>

                    <div className="footer-socials">
                        <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
                        <a href="https://facebook.com" aria-label="Facebook"><FaFacebookF /></a>
                        <a href="https://pinterest.com" aria-label="Pinterest"><FaPinterestP /></a>
                        <a href="https://youtube.com" aria-label="YouTube"><FaYoutube /></a>
                    </div>

                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3>Explore</h3>
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop All</Link>
                    <Link to="/categories">Categories</Link>
                    <Link to="/about">About Us</Link>
                </div>

                {/* Customer Support */}
                <div className="footer-links">
                    <h3>Customer Care</h3>
                    <Link to="/contact">Contact Us</Link>
                    <Link to="/faq">FAQs</Link>
                    <Link to="/shipping">Shipping Policy</Link>
                    <Link to="/returns">Returns & Refunds</Link>
                </div>

                {/* Policies */}
                <div className="footer-links">
                    <h3>Information</h3>
                    <Link to="/privacy-policy">Privacy Policy</Link>
                    <Link to="/terms">Terms & Conditions</Link>
                    <Link to="/track-order">Track My Order</Link>
                    <Link to="/my-account">My Account</Link>
                </div>

                {/* Contact */}
                <div className="footer-contact">
                    <h3>Get In Touch</h3>

                    <p>
                        <FaEnvelope />
                        hello@blushcart.com
                    </p>

                    <p>
                        <FaPhone />
                        Customer Support
                    </p>

                    <p>
                        <FaLocationDot />
                        India
                    </p>
                </div>

            </div>

            <div className="footer-divider"></div>

            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} BlushCart. All rights reserved.
                </p>

                <p>
                    Made with <FaHeart /> for fashion lovers ♡
                </p>

            </div>

        </footer>
    );
};

export default Footer;
