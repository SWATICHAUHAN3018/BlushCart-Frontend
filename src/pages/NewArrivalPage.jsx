
import React from "react";

import NewArrival from "../components/NewArrival/NewArrivalProduct";

import "../styles/TrendingPage.css";

const NewArrivalPage = () => {

    return (

        <main className="trending-page">

            <div className="trending-banner">

                <span>FRESH FINDS JUST FOR YOU ♡</span>

                <h1>
                    New <span>Arrivals</span> ✨
                </h1>

                <p>
                    Explore our latest collections and discover your new favourites.
                </p>

            </div>

            <NewArrival />

        </main>

    );

};

export default NewArrivalPage;
