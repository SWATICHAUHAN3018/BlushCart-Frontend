import React from 'react';
import { FaRegHeart } from "react-icons/fa6";
import "../styles/Home.css";
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import FeaturedProducts from "../components/FeaturedProducts";
import OfferBanner from "../components/OfferBanner";
import ShopTheLook from '../components/ShopTheLook';
import NewArrivals from "../components/NewArrivals";
import CustomerReviews from "../components/CustomerReviews";
import Newsletter from "../components/Newsletter";

const Home = () => {
    return (
      <>
      <HeroSection />
      <CategorySection />
       <FeaturedProducts />
       <OfferBanner />
       <ShopTheLook />
       <NewArrivals />
       <CustomerReviews />
       <Newsletter />
      </>
    );
};

export default Home;