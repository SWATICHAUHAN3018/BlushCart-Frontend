import React from 'react';
import BagsHero from '../components/Bags/BagsHero';
import BagsCategories from '../components/Bags/BagsCategories';
import TrendingBags from '../components/Bags/TrendingBags';

const BagsPage = () => {
    return (
        <>
            <BagsHero />
            <BagsCategories />
            <TrendingBags />
        </>
    )
}

export default BagsPage