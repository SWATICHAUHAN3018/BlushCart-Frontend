import React from "react";
import HeelsHero from "../components/heels/HeelsHero";
import HeelsCategories from "../components/heels/HeelsCategories";
import TrendingHeels from "../components/heels/TrendingHeels";


const HeelsPage = () => {
    return (
        <>

            <HeelsHero />

            <HeelsCategories />

            <TrendingHeels />

        </>
    );
};

export default HeelsPage;