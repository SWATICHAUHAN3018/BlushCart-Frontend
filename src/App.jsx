import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import MainLayout from "./layout/MainLayout.jsx";
import ClothingPage from "./pages/ClothingPage";
import ShopPage from "./pages/ShopPage";
import BeautyPage from "./pages/BeautyPage";
import AccessoriesPage from './pages/AccessoriesPage.jsx';
import HeelsPage from './pages/HeelsPage.jsx';
import TrendingPage from './pages/TrendingPage.jsx';
import NewArrivalPage from "./pages/NewArrivalPage";
import IndianWearPage from "./pages/IndianWearPage";
import WesternDressPage from './pages/WesternDressPage.jsx';
import BagsPage from './pages/BagsPage.jsx';
import FootwearPage from './pages/FootwearPage.jsx';

function App() {


  return (
    <>
      <Routes>
        {/* Shop: announcement + navbar */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/clothing" element={<ClothingPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/beauty" element={<BeautyPage />} />
          <Route path="/Accessories" element={<AccessoriesPage />} />
          <Route path="/heels" element={<HeelsPage />} />
           <Route path="/trending" element={<TrendingPage />} />
           <Route path="/new-arrivals" element={<NewArrivalPage />} />
           <Route path="/indian-wear" element={<IndianWearPage />} />
           <Route path="/Western-wear" element={<WesternDressPage  />} />
            <Route path="/bags" element={<BagsPage />} />
             <Route path="/footwear" element={<FootwearPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
