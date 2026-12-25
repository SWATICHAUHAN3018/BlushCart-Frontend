import React, { useState} from "react";
import "../styles/Navbar.css";
import "../styles/variables.css";
import "../styles/global.css";
import "../styles/animation.css";

import {
    FiSearch,
    FiUser,
    FiHeart,
    FiShoppingBag,
    FiMenu,
    FiX,
    FiGrid
} from "react-icons/fi";


const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [ profileOpen, setProfileOpen ] = useState(false);

    return (
        <header className="main-header">

            <div className="navbar container">

                <div className="navbar-logo">
                    <h1> ♡ BlushCart </h1>
                    <p>shop pretty, live pretty ♡</p>
                </div>

                <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
                    <a href="/">Home</a>
                    <a href="/shop">Shop</a>
                    <a href="/trending">Trending</a>
                    <a href="/new-arrivals">New Arrival</a>
                    <a href="/categories">Categories</a>
                    <a href="/about">About</a>
                </nav>

                <div className="navbar-icons">

                    <button aria-label="Search">
                        <FiSearch />
                    </button>

                    {/* Profile Dropdown */}
                    <div className="profile-container">

                        <button
                            aria-label="Profile"
                            onClick={() => setProfileOpen(!profileOpen)}
                        >
                            <FiUser />
                        </button>

                        {profileOpen && (
                            <div className="profile-dropdown">

                                <a href="/login">
                                    <FiUser /> My Account
                                </a>

                                <a href="/admin">
                                    <FiGrid /> Admin Dashboard
                                </a>

                            </div>
                        )}

                    </div>

                    <button aria-label="Wishlist">
                        <FiHeart />
                    </button>

                    <button aria-label="Shopping Bag">
                        <FiShoppingBag />
                    </button>

                </div>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <FiX /> : <FiMenu />}
                </button>

            </div>
        </header>
    );
};

export default Navbar;