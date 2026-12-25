import React from "react";

import TrendingProducts from "../components/Trending/TrendingProducts";

import "../styles/TrendingPage.css";

const TrendingPage = () => {

    return (

        <main className="trending-page">

            <div className="trending-banner">

                <span>THE MOST LOVED PIECES ♡</span>

                <h1>
                    Trending <span>Now</span> ✨
                </h1>

                <p>
                    Discover the styles everyone is loving right now.
                </p>

            </div>

            <TrendingProducts />

        </main>

    );

};

export default TrendingPage;