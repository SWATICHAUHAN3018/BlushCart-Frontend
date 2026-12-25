import React from "react";
import AccessoriesHero from "../components/Accessories/AccessoriesHero";
import AccessoriesCategories from "../components/Accessories/AccessoriesCategories";
import TrendingAccessories from "../components/Accessories/TrendingAccessories";

const AccessoriesPage = () => {
    return (
        <>
            <AccessoriesHero />
            <AccessoriesCategories />
            <TrendingAccessories />
        </>
    );
};
export default AccessoriesPage;