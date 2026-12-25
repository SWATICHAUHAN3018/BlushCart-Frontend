import React from "react";
import ClothingHero from "../components/Clothing/ClothingHero";
import ClothingSection from "../components/Clothing/ClothingSection";
import TrendingClothing from "../components/Clothing/TrendingClothing";


const ClothingPage = () => {
    return (
        <>
           <ClothingHero />
           <ClothingSection />
           <TrendingClothing />
        </>
    );
};

export default ClothingPage;
